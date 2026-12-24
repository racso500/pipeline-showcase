// Everything the page offers. `pick: "one"` is a single choice, `pick: "many"` is any number.
// A style's `sets` are the suggestions it makes for the later questions.

export const questions = {
  style: {
    title: "Overall style", pick: "one", view: "home",
    help: "Start here. A style suggests an answer to every question below, and you can overrule any of them.",
    options: {
      minimal: ["Minimal", "Few elements and a lot of space. Suits a product with one clear job.",
        { scheme: "accent", type: "single", layout: "columns", depth: "flat", image: "none", icons: "outlined", button: "filled", nav: "top", form: "underlined", motion: "subtle" }, { strength: 80, scale: 125, space: 125, radius: 4 }],
      layered: ["Layered cards", "Surfaces float at different heights, as in Google’s Material Design. Suits everyday apps.",
        { scheme: "tonal", type: "single", layout: "columns", depth: "shadow", image: "illustration", icons: "filled", button: "filled", nav: "bottom", form: "filled", motion: "lively" }, { strength: 100, scale: 120, space: 100, radius: 14 }],
      glass: ["Glass", "Frosted, see-through panels over colour. Keep text off the busiest areas.",
        { scheme: "gradient", type: "single", layout: "columns", depth: "glass", image: "three", icons: "outlined", button: "soft", nav: "top", form: "filled", motion: "lively" }, { strength: 120, scale: 125, space: 100, radius: 18 }],
      soft: ["Soft and extruded", "Shapes look pressed out of the page, also called neumorphism. Edges are faint, so buttons need clear labels.",
        { scheme: "tonal", type: "single", layout: "columns", depth: "soft", image: "three", icons: "filled", button: "soft", nav: "top", form: "filled", motion: "subtle" }, { strength: 70, scale: 115, space: 115, radius: 20 }],
      brutal: ["Neo-brutalist", "Thick outlines, hard shadows and raw colour. Hard to ignore, and hard to use quietly.",
        { scheme: "multi", type: "oversized", layout: "columns", depth: "hard", image: "illustration", icons: "filled", button: "filled", nav: "top", form: "boxed", motion: "playful" }, { strength: 130, scale: 140, space: 90, radius: 0 }],
      bento: ["Bento grid", "Tiles of different sizes, each holding one idea. Suits overviews and feature pages.",
        { scheme: "tonal", type: "single", layout: "tiles", depth: "flat", image: "three", icons: "duotone", button: "filled", nav: "top", form: "filled", motion: "lively" }, { strength: 100, scale: 125, space: 90, radius: 18 }],
      editorial: ["Editorial", "Reads like a magazine, with serif headlines and strong pictures. Suits stories.",
        { scheme: "accent", type: "pair", layout: "asymmetric", depth: "flat", image: "photo", icons: "outlined", button: "text", nav: "top", form: "underlined", motion: "subtle" }, { strength: 90, scale: 140, space: 115, radius: 0 }],
      bold: ["Bold type", "The words are the picture. Needs short, confident headlines.",
        { scheme: "contrast", type: "oversized", layout: "columns", depth: "flat", image: "none", icons: "filled", button: "filled", nav: "top", form: "boxed", motion: "lively" }, { strength: 100, scale: 160, space: 100, radius: 0 }],
      dense: ["Dense and practical", "A lot on screen at once. Suits people who use it all day.",
        { scheme: "accent", type: "compact", layout: "columns", depth: "outlined", image: "none", icons: "outlined", button: "outlined", nav: "side", form: "boxed", motion: "still" }, { strength: 80, scale: 110, space: 60, radius: 3 }],
      immersive: ["Immersive", "One picture fills the screen and everything sits on top. Needs excellent images.",
        { scheme: "accent", mode: "dark", type: "pair", layout: "full", depth: "glass", image: "photo", icons: "outlined", button: "filled", nav: "top", form: "filled", motion: "lively" }, { strength: 90, scale: 145, space: 100, radius: 10 }],
    },
  },
  scheme: {
    title: "Colour scheme", pick: "one", view: "home", tunes: ["hue", "strength"],
    options: {
      accent: ["One accent", "Neutral everywhere, with colour kept for the main action."],
      tonal: ["Tonal", "Every surface is a tint of the same colour."],
      contrast: ["High contrast", "Black on white, or the reverse. The easiest to read."],
      multi: ["Multi-colour", "Several colours, each with a job. Needs strict rules to stay tidy."],
      gradient: ["Gradient", "Colours blend across the background."],
    },
  },
  mode: {
    title: "Light or dark", pick: "one", view: "home",
    options: {
      light: ["Light", "Always light."],
      dark: ["Dark", "Always dark."],
      auto: ["Follow the device", "Matches what each person has set. Both versions get designed."],
    },
  },
  type: {
    title: "Typeface approach", pick: "one", view: "home", tunes: ["scale", "measure"],
    options: {
      single: ["Single family", "One typeface throughout. Calm and quick to load."],
      pair: ["Contrasting pair", "A serif for headlines and a sans for reading."],
      oversized: ["Oversized headlines", "Wide, heavy headlines that carry the page."],
      compact: ["Compact", "Narrow letters that fit more in less space."],
    },
  },
  depth: {
    title: "Shape and depth", pick: "one", view: "home", tunes: ["radius"],
    options: {
      flat: ["Flat", "Tint alone separates one surface from another."],
      outlined: ["Outlined", "Thin borders and no shadows."],
      shadow: ["Shadowed", "Soft shadows lift cards off the page."],
      glass: ["Translucent", "Frosted panels let the background through."],
      soft: ["Extruded", "Light and dark edges make shapes look moulded."],
      hard: ["Hard shadow", "Thick outline with a solid offset shadow."],
    },
  },
  image: {
    title: "Images", pick: "one", view: "home", tunes: ["weight"],
    help: "These pictures are drawn stand-ins, to show the direction.",
    options: {
      photo: ["Photography", "Real places and people. The most believable, and the most work."],
      illustration: ["Illustration", "Drawn scenes in the brand’s own colours."],
      three: ["3D", "Modelled objects with light and shade."],
      none: ["No images", "Type, colour and layout do the work. The fastest to load."],
    },
  },
  icons: {
    title: "Icons", pick: "one", view: "icons",
    options: {
      outlined: ["Outlined", "Light lines that sit quietly beside text."],
      filled: ["Filled", "Solid shapes that read well when small."],
      duotone: ["Two-tone", "A line over a tint. More character, more colour."],
    },
  },
  layout: {
    title: "Page layout", pick: "one", view: "home", tunes: ["space"],
    options: {
      columns: ["Column grid", "Even columns. Predictable and easy to scan."],
      tiles: ["Tiles", "Blocks of different sizes, packed together."],
      asymmetric: ["Asymmetric", "Deliberately off balance, to pull the eye."],
      full: ["Full width", "Content reaches every edge of the screen."],
    },
  },
  screen: {
    title: "Leading screen size", pick: "one", view: "screen",
    help: "It has to work well on every size. This is the one that gets designed first.",
    options: {
      phone: ["Phone first", "Most people will use it on the move."],
      desktop: ["Desktop first", "Most people will use it at a desk."],
      equal: ["Equal", "Both are designed side by side."],
    },
  },
  nav: {
    title: "Navigation", pick: "one", view: "home",
    options: {
      top: ["Top bar", "Familiar on websites. Best with a few sections."],
      side: ["Side rail", "Always visible. Room for many sections."],
      bottom: ["Bottom tabs", "Within thumb’s reach on a phone."],
    },
  },
  button: {
    title: "Main button", pick: "one", view: "buttons",
    options: {
      filled: ["Filled", "Solid colour. Impossible to miss."],
      outlined: ["Outlined", "A border and no fill. Quieter."],
      soft: ["Soft", "A pale tint with coloured text."],
      text: ["Text and arrow", "Reads as a link. Suits calm pages."],
    },
  },
  form: {
    title: "Form fields", pick: "one", view: "form",
    options: {
      boxed: ["Boxed", "A full outline. The clearest place to type."],
      filled: ["Filled", "A tinted block with no outline."],
      underlined: ["Underlined", "A single line. Elegant, easier to overlook."],
    },
  },
  table: {
    title: "Tables", pick: "one", view: "table",
    options: {
      ruled: ["Ruled", "Thin lines between rows."],
      striped: ["Striped", "Every other row is tinted. Good for wide tables."],
      cards: ["Row cards", "Each row is its own card. Works on phones."],
    },
  },
  dialog: {
    title: "Dialogs", pick: "one", view: "dialog",
    options: {
      centre: ["Centred box", "Interrupts. For decisions that matter."],
      panel: ["Side panel", "Keeps the page in view while you work."],
      sheet: ["Bottom sheet", "Slides up within thumb’s reach."],
    },
  },
  motion: {
    title: "Amount of motion", pick: "one", demo: true, tunes: ["speed"],
    help: "Every sample plays once as it appears. If your device asks for less motion, you see the calmer version.",
    options: {
      still: ["Still", "Things change with a plain fade."],
      subtle: ["Subtle", "Small movements you feel more than see."],
      lively: ["Lively", "Clear movement that shows what changed."],
      playful: ["Playful", "Bounce and overshoot. Easy to overdo."],
    },
  },
  technique: {
    title: "Motion techniques", pick: "many", demo: true,
    help: "Tick as many as you like. Anything left unticked is off limits.",
    options: {
      pulse: ["Pulse to confirm", "A brief pulse on the thing you pressed shows that it worked."],
      expand: ["Expand the same element", "The card grows into the next view, so you never lose your place."],
      crossfade: ["Crossfade icons with blur", "One icon softly blurs into the next."],
      rubber: ["Rubber band past the edge", "Pull past the end and it stretches, then springs back. Drag it."],
      mask: ["Reveal with masks", "A moving edge uncovers the content."],
      stage: ["Stage the focus", "One thing stands out at a time while the rest waits."],
      page: ["Page transitions", "Pages slide, so forward and back feel different."],
      scroll: ["Scroll-led story", "The scene moves as you scroll through it."],
    },
  },
  tone: {
    title: "Tone of voice", pick: "one", view: "words",
    options: {
      formal: ["Formal", "Measured and exact."],
      plain: ["Plain", "Says it simply."],
      friendly: ["Friendly", "Like someone who works there."],
      playful: ["Playful", "Has a joke ready. Drop it when things go wrong."],
    },
  },
  length: {
    title: "How much to say", pick: "one", view: "words",
    options: {
      brief: ["Brief", "The least that still makes sense."],
      explain: ["Explanatory", "Gives the reason as well."],
    },
  },
};

// [label, min, max, step, starting value, how to say the value]
export const tunes = {
  hue: ["Brand colour", 0, 355, 5, 215, (v) => hueName(v)],
  strength: ["Colour strength", 30, 150, 10, 100, (v) => `${v}%`],
  scale: ["Headline size", 100, 170, 5, 125, (v) => `${(v / 100).toFixed(2)}×`],
  measure: ["Longest line of text", 45, 80, 5, 65, (v) => `${v} letters`],
  radius: ["Corner roundness", 0, 28, 1, 8, (v) => (v ? `${v} px` : "Square")],
  space: ["Space between things", 50, 150, 5, 100, (v) => (v < 80 ? "Tight" : v > 115 ? "Generous" : "Even")],
  weight: ["Largest image file", 50, 500, 50, 200, (v) => `${v} KB`],
  speed: ["Speed of a movement", 100, 600, 20, 280, (v) => `${v} ms`],
};

const hueNames = [[20, "Red"], [45, "Red-orange"], [70, "Orange"], [100, "Yellow"], [130, "Lime"], [165, "Green"], [195, "Teal"], [225, "Sea blue"], [255, "Sky blue"], [285, "Blue"], [315, "Violet"], [340, "Magenta"], [361, "Pink"]];
const hueName = (v) => hueNames.find(([end]) => v < end)[1];

export const families = [
  ["look", "Look", "What people notice first.", ["style", "scheme", "mode", "type", "depth", "image", "icons"]],
  ["structure", "Structure", "Where things go and how they are used.", ["layout", "screen", "nav", "button", "form", "table", "dialog"]],
  ["feel", "Feel", "How it moves and how it speaks.", ["motion", "technique", "tone", "length"]],
];

// Used until you choose a style or answer a question.
export const start = {
  scheme: "accent", mode: "light", type: "single", depth: "flat", image: "illustration", icons: "outlined",
  layout: "columns", screen: "equal", nav: "top", button: "filled", form: "boxed", table: "ruled", dialog: "centre",
  motion: "lively", tone: "plain", length: "brief",
};

export const alwaysDrawn = [
  ["loading", "Loading", "The shape of the page appears first."],
  ["empty", "Nothing yet", "Says what goes here and how to start."],
  ["error", "Something to fix", "Says what is wrong, beside the problem."],
  ["success", "Done", "Confirms it, and says what happens next."],
  ["missing", "Page not found (404)", "Offers a way back."],
  ["broken", "Something went wrong (500)", "Takes the blame and says what to do."],
  ["cookies", "Cookie notice", "Only if it is needed. Refusing is as easy as accepting."],
  ["tab", "Browser tab icon", "Recognisable at the smallest size."],
  ["share", "Sharing image", "What appears when someone sends the link."],
];

export const laws = [
  ["fitts", "Fitts’s law", "Big, close targets are quicker to hit. The main action is large and near where people are already working."],
  ["hick", "Hick’s law", "More choices take longer to decide between. Each step shows only the choices it needs."],
  ["doherty", "Doherty threshold", "People stay in flow when the answer comes within 400 ms. Any longer wait shows progress."],
];

export const guidance = [
  ["jakob", "Jakob’s law", "People expect it to work like what they already use. Save originality for the look."],
  ["miller", "Miller’s law", "Short-term memory holds about seven things. Break content into small groups. It is not a limit on menus."],
  ["tesler", "Tesler’s law", "Some complexity can’t be removed, only moved. Let the product carry it."],
  ["peak", "Peak-end rule", "People remember the strongest moment and the last one. Give both extra care."],
  ["restorff", "Von Restorff effect", "The odd one out is remembered. Let one thing stand out, and not by colour alone."],
];

export const rules = [
  "One main job and one obvious next step on each screen",
  "Colour, type and spacing come only from the choices made here",
  "Readable contrast, large targets, and nothing told by colour alone",
  "Everything works by keyboard, with a visible focus",
  "It works well on every screen size",
  "Main content within 2.5 seconds, a response within 200 ms, and nothing jumps about",
  "Loading, empty, error and success are all designed",
  "Words are plain, short and specific",
  "Motion has a purpose, and stops for people who ask for less",
  "It is recognisably this brand, not a template",
];

export const copy = {
  formal: { h: "Guided coastal walks", brief: "Places are limited and must be reserved.", explain: "Places are limited and must be reserved. Each walk is led by a qualified guide and proceeds in most weather.", b: "Reserve a place" },
  plain: { h: "Walk the coast path", brief: "Small groups, every Saturday.", explain: "Small groups, every Saturday. A guide leads the way, so you don’t need a map or any experience.", b: "Book a place" },
  friendly: { h: "Come and walk with us", brief: "We go every Saturday. Bring a friend.", explain: "We go every Saturday, and new faces are welcome. We’ll bring the map and the flask, so just bring good shoes.", b: "Save my place" },
  playful: { h: "Boots on. Phones away.", brief: "Mud is likely. Regret is not.", explain: "Mud is likely. Regret is not. We’ve walked every mile of this path, so you can look at the sea and not the map.", b: "Count me in" },
};
