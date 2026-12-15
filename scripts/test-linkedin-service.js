const assert = require("assert");
const fs = require("fs");
const path = require("path");
const ts = require(path.resolve(__dirname, "../ltflow/node_modules/typescript"));

function loadLinkedInService() {
  const srcPath = path.resolve(__dirname, "../ltflow/services/linkedinService.ts");
  const source = fs.readFileSync(srcPath, "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
    },
  });
  const mod = { exports: {} };
  const fn = new Function("exports", "require", "module", outputText);
  fn(mod.exports, (id) => {
    if (id === "@/utils/SocialPost") return {};
    return require(id);
  }, mod);
  return mod.exports;
}

async function runTests() {
  const savedEnv = { ...process.env };
  const originalFetch = global.fetch;

  try {
    // 1. Missing credentials -> unconfigured, no dummy posts
    delete process.env.LINKEDIN_ORGANIZATION_ID;
    delete process.env.LINKEDIN_ACCESS_TOKEN;
    delete process.env.LINKEDIN_EMBED_URLS;
    let svc = loadLinkedInService();
    let res = await svc.getLinkedInPosts();
    assert.strictEqual(res.source, "unconfigured");
    assert.strictEqual(res.errorCode, "missing_credentials");
    assert.deepStrictEqual(res.posts, []);

    // 2. Embed fallback parses valid LinkedIn URNs/URLs and ignores unsafe URLs
    process.env.LINKEDIN_EMBED_URLS = [
      "urn:li:share:7000000000000000001",
      "https://www.linkedin.com/feed/update/urn:li:ugcPost:7000000000000000002/",
      "https://evil.example.com/feed/update/urn:li:share:999",
      "https://www.linkedin.com/embed/feed/update/urn:li:activity:7000000000000000003",
      "urn:li:share:7000000000000000004",
    ].join(",");
    svc = loadLinkedInService();
    res = await svc.getLinkedInPosts();
    assert.strictEqual(res.source, "embed");
    assert.strictEqual(res.posts.length, 3);
    assert.strictEqual(
      res.posts[0].embedUrl,
      "https://www.linkedin.com/embed/feed/update/urn:li:share:7000000000000000001"
    );
    assert.strictEqual(
      res.posts[1].embedUrl,
      "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7000000000000000002"
    );
    assert.strictEqual(
      res.posts[2].embedUrl,
      "https://www.linkedin.com/embed/feed/update/urn:li:activity:7000000000000000003"
    );

    // 3. Live API mock: sorts newest-first, filters private/draft, resolves image & video, skips expired image
    process.env.LINKEDIN_ORGANIZATION_ID = "123456";
    process.env.LINKEDIN_ACCESS_TOKEN = "test-token";
    delete process.env.LINKEDIN_EMBED_URLS;

    global.fetch = async (url) => {
      if (url.includes("/rest/posts")) {
        return {
          ok: true,
          status: 200,
          json: async () => ({
            elements: [
              {
                id: "urn:li:share:1001",
                commentary: "Oldest \\#fintech post",
                publishedAt: 1700000000000,
                visibility: "PUBLIC",
                lifecycleState: "PUBLISHED",
                content: { media: { id: "urn:li:image:img1" } },
              },
              {
                id: "urn:li:share:1002",
                commentary: "Draft should be skipped",
                publishedAt: 1730000000000,
                visibility: "PUBLIC",
                lifecycleState: "DRAFT",
              },
              {
                id: "urn:li:ugcPost:1003",
                commentary: "Newest video update",
                publishedAt: 1720000000000,
                visibility: "PUBLIC",
                lifecycleState: "PUBLISHED",
                content: { media: { id: "urn:li:video:vid1" } },
              },
              {
                id: "urn:li:share:1004",
                commentary: "Second newest expired image",
                publishedAt: 1710000000000,
                visibility: "PUBLIC",
                lifecycleState: "PUBLISHED",
                content: { media: { id: "urn:li:image:imgExpired" } },
              },
              {
                id: "urn:li:share:1005",
                commentary: "Fourth public post excluded by top-3 cap",
                publishedAt: 1690000000000,
                visibility: "PUBLIC",
                lifecycleState: "PUBLISHED",
              },
            ],
          }),
        };
      }
      if (url.includes("img1")) {
        return {
          ok: true,
          status: 200,
          json: async () => ({
            downloadUrl: "https://media.licdn.com/valid-img.jpg",
            downloadUrlExpiresAt: Date.now() + 3600_000,
          }),
        };
      }
      if (url.includes("imgExpired")) {
        return {
          ok: true,
          status: 200,
          json: async () => ({
            downloadUrl: "https://media.licdn.com/expired.jpg",
            downloadUrlExpiresAt: Date.now() - 1000,
          }),
        };
      }
      if (url.includes("vid1")) {
        return {
          ok: true,
          status: 200,
          json: async () => ({
            status: "AVAILABLE",
            thumbnail: "https://media.licdn.com/video-thumb.jpg",
          }),
        };
      }
      throw new Error(`Unexpected fetch URL: ${url}`);
    };

    svc = loadLinkedInService();
    res = await svc.getLinkedInPosts();
    assert.strictEqual(res.source, "api");
    assert.strictEqual(res.posts.length, 3);
    assert.strictEqual(res.posts[0].id, "urn:li:ugcPost:1003");
    assert.strictEqual(res.posts[0].mediaType, "VIDEO");
    assert.strictEqual(res.posts[0].thumbnailUrl, "https://media.licdn.com/video-thumb.jpg");
    assert.strictEqual(res.posts[1].id, "urn:li:share:1004");
    assert.strictEqual(res.posts[1].thumbnailUrl, undefined); // expired image excluded
    assert.strictEqual(res.posts[2].id, "urn:li:share:1001");
    assert.strictEqual(res.posts[2].caption, "Oldest #fintech post");
    assert.strictEqual(res.posts[2].thumbnailUrl, "https://media.licdn.com/valid-img.jpg");

    // 4. Token expired (401) returns error without throwing when uncached
    global.fetch = async () => ({ ok: false, status: 401, headers: new Map() });
    svc = loadLinkedInService();
    res = await svc.getLinkedInPosts();
    assert.strictEqual(res.source, "error");
    assert.strictEqual(res.errorCode, "token_expired");
    assert.deepStrictEqual(res.posts, []);

    // 5. Rate limit (429) returns rate_limited without throwing
    global.fetch = async () => ({
      ok: false,
      status: 429,
      headers: { get: () => "120" },
    });
    svc = loadLinkedInService();
    res = await svc.getLinkedInPosts();
    assert.strictEqual(res.source, "error");
    assert.strictEqual(res.errorCode, "rate_limited");
    assert.deepStrictEqual(res.posts, []);

    console.log("All LinkedIn service tests passed.");
  } finally {
    process.env = savedEnv;
    global.fetch = originalFetch;
  }
}

runTests().catch((err) => {
  console.error(err);
  process.exit(1);
});
