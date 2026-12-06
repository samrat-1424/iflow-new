/**
 * Shared design tokens, color palette, and typography hierarchy for all Solution pages.
 * Grounded in the iFLOW website theme (#623f99, #9a3f91, #0a1f44, #3B1259 -> #2d0b47)
 * and Poppins font family (--font-poppins).
 */
export const SOLUTION_THEME = {
  colors: {
    brandPrimary: "#623f99",
    brandSecondary: "#9a3f91",
    brandAccent: "#e51ede",
    headingDark: "#0a1f44",
    surfaceLight: "#ffffff",
    surfaceTint: "#faf8fd",
    surfaceGradient: "bg-gradient-to-b from-[#fbf9fe] via-[#f7f3fb] to-white",
    surfaceDarkGradient: "bg-gradient-to-br from-[#3B1259] via-[#501c78] to-[#2d0b47]",
    primaryGradient: "bg-gradient-to-r from-[#623f99] to-[#9a3f91]",
  },
  typography: {
    eyebrowLight:
      "inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-purple-100/80 text-[#9a3f91] text-xs font-bold tracking-[0.16em] uppercase border border-purple-200/60 shadow-2xs",
    eyebrowDark:
      "inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/10 text-purple-200 text-xs font-bold tracking-[0.16em] uppercase border border-white/20 backdrop-blur-md",
    h2Light:
      "text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0a1f44] tracking-tight leading-[1.2]",
    h2Dark:
      "text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-[1.2]",
    h3Card:
      "text-lg sm:text-xl font-bold text-[#0a1f44] tracking-tight leading-[1.35]",
    h4Sub:
      "text-base sm:text-lg font-semibold text-slate-900 tracking-tight leading-[1.4]",
    subtitleLight:
      "text-slate-600 text-sm sm:text-base lg:text-lg leading-[1.7] font-normal",
    subtitleDark:
      "text-purple-100/90 text-sm sm:text-base lg:text-lg leading-[1.7] font-normal",
    bodyText:
      "text-sm sm:text-[15px] text-slate-600 leading-[1.65] font-normal",
    bodySmall:
      "text-xs sm:text-sm text-slate-600 leading-[1.6] font-normal",
    microLabel:
      "text-[11px] font-bold uppercase tracking-[0.14em]",
  },
  layout: {
    sectionLight:
      "relative py-20 lg:py-24 px-6 sm:px-8 lg:px-16 bg-white border-b border-purple-100/70 overflow-hidden",
    sectionTint:
      "relative py-20 lg:py-24 px-6 sm:px-8 lg:px-16 bg-[#faf8fd] border-b border-purple-100/70 overflow-hidden",
    sectionTintGradient:
      "relative py-20 lg:py-24 px-6 sm:px-8 lg:px-16 bg-gradient-to-b from-[#fbf9fe] via-[#f7f3fb] to-white border-b border-purple-100/70 overflow-hidden",
    sectionDark:
      "relative py-20 lg:py-24 px-6 sm:px-8 lg:px-16 bg-gradient-to-br from-[#3B1259] via-[#501c78] to-[#2d0b47] text-white overflow-hidden",
    container: "relative max-w-7xl mx-auto z-10",
    headerWrapper: "text-center max-w-3xl mx-auto mb-12 sm:mb-14 space-y-4",
  },
  buttons: {
    primary:
      "inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#623f99] to-[#9a3f91] text-white font-bold text-sm sm:text-base shadow-lg shadow-purple-950/20 hover:shadow-xl hover:scale-[1.02] transition-all duration-300",
    secondaryOutline:
      "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-purple-200 bg-white text-[#623f99] font-semibold text-sm hover:bg-purple-50 hover:border-purple-300 transition-all duration-300",
    darkGhost:
      "inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm sm:text-base backdrop-blur-md transition-all duration-300",
  },
} as const;
