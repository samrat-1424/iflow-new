const assert = require("assert");
const fs = require("fs");
const path = require("path");
const ts = require(path.resolve(__dirname, "../ltflow/node_modules/typescript"));

function loadEcosystemComponent(reactStub, threeStub) {
  const srcPath = path.resolve(__dirname, "../ltflow/components/EcosystemCanvas3D.tsx");
  const source = fs.readFileSync(srcPath, "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      jsx: ts.JsxEmit.React,
      esModuleInterop: true,
    },
  });
  const mod = { exports: {} };
  const fn = new Function("exports", "require", "module", outputText);
  fn(
    mod.exports,
    (id) => {
      if (id === "react") return reactStub;
      if (id === "three") return threeStub;
      return require(id);
    },
    mod
  );
  return mod.exports.default;
}

function run() {
  const originalWindow = global.window;
  const originalDocument = global.document;
  const originalConsoleError = console.error;

  const consoleErrors = [];
  console.error = (...args) => consoleErrors.push(args.join(" "));

  try {
    let effects = [];
    let rendererConstructed = 0;

    const fakeContainer = {
      clientWidth: 1200,
      clientHeight: 700,
      appendChild: () => {},
      contains: () => false,
    };

    const reactStub = {
      default: { createElement: () => null },
      createElement: () => null,
      useRef: (init) => ({
        current: init === null ? fakeContainer : init,
      }),
      useEffect: (fn) => {
        effects.push(fn);
      },
    };

    const threeStub = {
      Scene: class {},
      PerspectiveCamera: class {
        constructor() {
          this.position = { x: 0, y: 0, z: 0 };
        }
      },
      WebGLRenderer: class {
        constructor() {
          rendererConstructed++;
        }
      },
    };

    const Component = loadEcosystemComponent(reactStub, threeStub);

    // Case 1: Disabled WebGL (getContext returns null)
    effects = [];
    rendererConstructed = 0;
    global.window = { WebGL2RenderingContext: function () {}, devicePixelRatio: 1 };
    global.document = {
      createElement: () => ({ getContext: () => null }),
    };
    Component({ activeStep: 0 });
    effects.forEach((fn) => fn());
    assert.strictEqual(rendererConstructed, 0);
    assert.strictEqual(consoleErrors.length, 0);

    // Case 2: getContext throws SecurityError
    effects = [];
    global.document = {
      createElement: () => ({
        getContext: () => {
          throw new Error("WebGL blocked");
        },
      }),
    };
    Component({ activeStep: 1 });
    effects.forEach((fn) => fn());
    assert.strictEqual(rendererConstructed, 0);
    assert.strictEqual(consoleErrors.length, 0);

    // Case 3: isContextLost() === true
    effects = [];
    global.document = {
      createElement: () => ({
        getContext: () => ({ isContextLost: () => true }),
      }),
    };
    Component({ activeStep: 2 });
    effects.forEach((fn) => fn());
    assert.strictEqual(rendererConstructed, 0);
    assert.strictEqual(consoleErrors.length, 0);

    console.log("All EcosystemCanvas3D WebGL guard tests passed.");
  } finally {
    global.window = originalWindow;
    global.document = originalDocument;
    console.error = originalConsoleError;
  }
}

run();
