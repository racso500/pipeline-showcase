// Everything the page offers. `pick: "one"` is a single choice, `pick: "many"` is any number.
// `view` names the element in samples.js that shows the options, and `wide` gives it more room.
// A style's third value is the suggestions it makes for the later questions, and its fourth the slider settings.

export const questions = {
  style: {
    title: "Overall style", pick: "one", view: "kit",
    help: "Start here. A style suggests answers to most of the questions below, and you can overrule any of them.",
    options: {
      minimal: ["Minimal", "Few elements and a lot of space. Suits a product with one clear job.",
        { scheme: "mono", type: "single", layout: "single", depth: "flat", image: "none", icons: "outlined", button: "filled", nav: "top", form: "underlined", choice: "radios", loading: "bar", motion: "subtle" }, { strength: 80, scale: 125, space: 125, radius: 4 }],
      layered: ["Layered cards", "Surfaces float at different heights, as in Google’s Material Design. Suits everyday apps.",
        { scheme: "tonal", type: "single", layout: "columns", depth: "shadow", image: "illustration", icons: "filled", button: "filled", nav: "bottom", form: "filled", choice: "chips", notice: "toast", dialog: "sheet", motion: "lively" }, { strength: 100, scale: 120, space: 100, radius: 14 }],
      glass: ["Glass", "Frosted, see-through panels over colour. Keep text off the busiest areas.",
        { scheme: "gradient", type: "single", layout: "columns", depth: "glass", image: "three", icons: "outlined", button: "soft", nav: "floating", form: "filled", choice: "segments", motion: "lively" }, { strength: 120, scale: 125, space: 100, radius: 18 }],
      soft: ["Soft and extruded", "Shapes look pressed out of the page, also called neumorphism. Edges are faint, so buttons need clear labels.",
        { scheme: "tonal", type: "single", layout: "columns", depth: "soft", image: "three", icons: "filled", button: "soft", nav: "top", form: "filled", choice: "segments", motion: "subtle" }, { strength: 70, scale: 115, space: 115, radius: 20 }],
      brutal: ["Neo-brutalist", "Thick outlines, hard shadows and raw colour. Hard to ignore, and hard to use quietly.",
        { scheme: "multi", type: "oversized", layout: "columns", depth: "hard", image: "illustration", icons: "sharp", button: "filled", nav: "top", form: "boxed", choice: "cards", table: "grid", motion: "playful" }, { strength: 130, scale: 130, space: 90, radius: 0, line: 3 }],
      bento: ["Bento grid", "Tiles of different sizes, each holding one idea. Suits overviews and feature pages.",
        { scheme: "tonal", type: "single", layout: "tiles", depth: "flat", image: "three", icons: "duotone", button: "pill", nav: "floating", form: "filled", choice: "cards", motion: "lively" }, { strength: 100, scale: 125, space: 90, radius: 18 }],
      editorial: ["Editorial", "Reads like a magazine, with serif headlines and strong pictures. Suits stories.",
        { scheme: "accent", type: "pair", layout: "asymmetric", depth: "flat", image: "photo", icons: "outlined", button: "text", nav: "top", form: "underlined", collection: "rows", motion: "subtle" }, { strength: 90, scale: 145, space: 115, radius: 0 }],
      bold: ["Bold type", "The words are the picture. Needs short, confident headlines.",
        { scheme: "contrast", type: "oversized", layout: "single", depth: "flat", image: "none", icons: "filled", button: "filled", nav: "menu", form: "boxed", collection: "rows", tone: "bold", motion: "lively" }, { strength: 100, scale: 155, space: 100, radius: 0 }],
      dense: ["Dense and practical", "A lot on screen at once. Suits people who use it all day.",
        { scheme: "accent", type: "compact", layout: "detail", depth: "outlined", image: "none", icons: "outlined", button: "outlined", nav: "side", form: "side", choice: "dropdown", collection: "rows", table: "striped", dialog: "popover", motion: "still" }, { strength: 80, scale: 110, space: 60, radius: 3, text: 14, height: 36 }],
      immersive: ["Immersive", "One scene fills the screen and everything sits on top. Needs excellent images.",
        { scheme: "accent", mode: "dark", type: "pair", layout: "full", depth: "glass", image: "photo", icons: "outlined", button: "filled", nav: "menu", form: "filled", collection: "carousel", motion: "cinematic" }, { strength: 90, scale: 140, space: 100, radius: 10 }],
      rounded: ["Rounded and playful", "Chunky shapes, pastel colour and a bounce. Suits children, food and everyday fun.",
        { scheme: "pastel", type: "rounded", layout: "columns", depth: "shadow", image: "illustration", icons: "badge", button: "raised", nav: "bottom", form: "pill", choice: "cards", tone: "playful", motion: "playful" }, { strength: 120, scale: 130, space: 105, radius: 26 }],
      luxury: ["Quiet luxury", "Thin lines, serif type and nothing in a hurry. Suits high-value brands.",
        { scheme: "mono", type: "serif", layout: "split", depth: "outlined", image: "photo", icons: "outlined", button: "outlined", nav: "menu", form: "underlined", tone: "formal", motion: "cinematic" }, { strength: 60, scale: 135, space: 140, radius: 0 }],
      terminal: ["Terminal", "Fixed-width letters and glowing edges on black. Suits tools for technical people.",
        { scheme: "accent", mode: "dark", type: "mono", layout: "detail", depth: "glow", image: "none", icons: "sharp", button: "outlined", nav: "search", form: "boxed", table: "plain", loading: "bar", motion: "still" }, { strength: 150, scale: 105, space: 80, radius: 2 }],
      vivid: ["Full colour", "The brand colour floods everything. Memorable, and tiring on long visits.",
        { scheme: "flood", type: "oversized", layout: "split", depth: "flat", image: "duotone", icons: "filled", button: "pill", nav: "top", form: "filled", choice: "chips", tone: "bold", motion: "lively" }, { strength: 130, scale: 140, space: 105, radius: 16 }],
    },
  },
  scheme: {
    title: "Colour scheme", pick: "one", view: "colours", tunes: ["hue", "strength"],
    options: {
      accent: ["One accent", "Neutral everywhere, with colour kept for the main action."],
      mono: ["Black, white and grey", "No colour at all, so pictures and words stand out."],
      tonal: ["Tonal", "Every surface is a tint of the same colour."],
      duo: ["Two colours", "The brand colour and its opposite."],
      multi: ["Multi-colour", "Several colours, each with a job. Needs strict rules to stay tidy."],
      pastel: ["Pastel", "Pale colour with dark text. Gentle, and friendly to read."],
      flood: ["Full colour", "The brand colour is the background."],
      gradient: ["Gradient", "Colours blend across the background."],
      contrast: ["High contrast", "Black on white, or the reverse. The easiest to read."],
    },
  },
  mode: {
    title: "Light or dark", pick: "one", view: "mode",
    options: {
      light: ["Light", "Always light."],
      dark: ["Dark", "Always dark."],
      auto: ["Follow the device", "Matches what each person has set. Both versions get designed."],
      choose: ["Let people switch", "Follows the device, with a control to change it. Try it."],
    },
  },
  type: {
    title: "Typeface approach", pick: "one", view: "words", tunes: ["scale", "text", "measure"], also: "measure",
    options: {
      single: ["Single family", "One typeface throughout. Calm and quick to load."],
      pair: ["Contrasting pair", "A serif for headlines and a sans for reading."],
      serif: ["Serif throughout", "Bookish and settled. Suits long reading."],
      oversized: ["Oversized headlines", "Wide, heavy headlines that carry the page."],
      compact: ["Compact", "Narrow letters that fit more in less space."],
      rounded: ["Rounded", "Soft letter ends. Friendly, less serious."],
      mono: ["Fixed width", "Every letter takes the same space. Technical, and wide to set."],
    },
  },
  depth: {
    title: "Shape and depth", pick: "one", view: "card", tunes: ["radius", "line", "space"],
    options: {
      flat: ["Flat", "Tint alone separates one surface from another."],
      outlined: ["Outlined", "Thin borders and no shadows."],
      shadow: ["Shadowed", "Soft shadows lift cards off the page."],
      glass: ["Translucent", "Frosted panels let the background through."],
      soft: ["Extruded", "Light and dark edges make shapes look moulded."],
      hard: ["Hard shadow", "Thick outline with a solid offset shadow."],
      inset: ["Sunken", "Cards look cut into the page."],
      glow: ["Glowing edge", "A lit outline in the brand colour. Strongest on dark."],
    },
  },
  icons: {
    title: "Icons", pick: "one", view: "icons", tunes: ["icon"],
    help: "Press one to select it.",
    options: {
      outlined: ["Outlined", "Light lines that sit quietly beside text."],
      filled: ["Filled", "Solid shapes that read well when small."],
      duotone: ["Two-tone", "A line over a tint. More character, more colour."],
      sharp: ["Sharp", "Square ends and heavier lines."],
      badge: ["In a badge", "Each icon sits in its own coloured shape."],
    },
  },
  image: {
    title: "Images", pick: "one", view: "image", tunes: ["weight"],
    help: "These pictures are drawn stand-ins, to show the direction.",
    options: {
      photo: ["Photography", "Real places and people. The most believable, and the most work."],
      duotone: ["Tinted photography", "Photos washed in the brand colour, so mixed sources match."],
      illustration: ["Illustration", "Drawn scenes in the brand’s own colours."],
      three: ["3D", "Modelled objects with light and shade."],
      pattern: ["Pattern", "Repeating shapes made from the brand. Tiny to load."],
      none: ["No images", "Type, colour and layout do the work. The fastest to load."],
    },
  },
  button: {
    title: "Main button", pick: "one", view: "buttons", tunes: ["height"],
    help: "Hover, press or tab to them.",
    options: {
      filled: ["Filled", "Solid colour. Impossible to miss."],
      outlined: ["Outlined", "A border and no fill. Quieter."],
      soft: ["Soft", "A pale tint with coloured text."],
      pill: ["Pill", "Fully rounded ends, whatever the corners elsewhere."],
      raised: ["Raised", "A thick lower edge that sinks when pressed."],
      gradient: ["Gradient", "Two colours blend across it."],
      icon: ["With an icon", "A picture beside the words. Quicker to spot."],
      text: ["Text and arrow", "Reads as a link. Suits calm pages."],
    },
  },
  form: {
    title: "Form fields", pick: "one", view: "form",
    help: "Type in them.",
    options: {
      boxed: ["Boxed", "A full outline. The clearest place to type."],
      filled: ["Filled", "A tinted block with one strong edge."],
      underlined: ["Underlined", "A single line. Elegant, easier to overlook."],
      floating: ["Floating label", "The label starts inside and moves up as you type."],
      pill: ["Pill", "Fully rounded. Friendly, best for short answers."],
      side: ["Label beside", "Saves height on long forms. Needs a wide screen."],
    },
  },
  choice: {
    title: "Picking one of a few", pick: "one", view: "choice",
    options: {
      radios: ["Radio buttons", "Every option in view. Familiar to everyone."],
      segments: ["Segmented control", "One joined bar. Best for two to four short words."],
      chips: ["Chips", "Loose pills that wrap onto new lines."],
      cards: ["Option cards", "Room to explain each one."],
      dropdown: ["Drop-down", "Hides the options. Only for long lists."],
    },
  },
  selected: {
    title: "Showing what is chosen", pick: "one", view: "options",
    help: "Each needs more than a colour change, so everyone can see it.",
    options: {
      shade: ["Shaded area", "The whole option is shaded and its name reversed."],
      outline: ["Outline", "A thick line around the chosen one."],
      fill: ["Solid colour", "The whole option takes the brand colour."],
      bar: ["Side bar", "A strong bar at the leading edge."],
      tick: ["Tick box", "A visible box to tick. Familiar, but one more thing to look at."],
    },
  },
  holder: {
    title: "Holding each option", pick: "one", view: "options",
    options: {
      none: ["No box", "Space alone keeps them apart. The calmest."],
      box: ["Boxed", "A line around each one."],
      tint: ["Tinted block", "Each sits on its own block of colour."],
      lines: ["Lines between", "Good for long lists."],
    },
  },
  area: {
    title: "Where people can press", pick: "one", view: "options",
    help: "Press on and around the names to see what responds.",
    options: {
      whole: ["The whole area", "Anywhere on the option. The easiest to hit."],
      name: ["The name", "Leaves room for other links inside the option."],
      control: ["A small control", "Only the circle. Precise, and easy to miss."],
    },
  },
  toggle: {
    title: "Turning things on", pick: "one", view: "toggle",
    options: {
      switch: ["Switch", "Takes effect at once."],
      tick: ["Tick box", "Suits a form you send at the end."],
      pair: ["On and off buttons", "Both states are spelled out."],
      pressed: ["Button that stays down", "Compact. Suits toolbars and favourites."],
    },
  },
  nav: {
    title: "Navigation", pick: "one", view: "nav", wide: true,
    options: {
      top: ["Top bar", "Familiar on websites. Best with a few sections."],
      side: ["Side rail", "Always visible. Room for many sections."],
      bottom: ["Bottom tabs", "Within thumb’s reach on a phone."],
      floating: ["Floating bar", "A rounded bar that hovers over the page."],
      menu: ["Menu button", "Everything behind one button. Tidy, but easy to miss."],
      dropdown: ["Drop-down menus", "Groups of links open from a bar. Suits big sites."],
      search: ["Search first", "Type to jump anywhere. Suits regular users."],
    },
  },
  sections: {
    title: "Splitting up long content", pick: "one", view: "sections", wide: true,
    options: {
      tabs: ["Tabs", "One part at a time, with the others a press away."],
      accordion: ["Accordion", "Headings that open in place. Works well on phones."],
      steps: ["Steps", "One after another, with progress shown."],
      more: ["Show more", "Starts short and grows if you want it."],
    },
  },
  collection: {
    title: "Showing several things", pick: "one", view: "collection", wide: true,
    options: {
      cards: ["Cards", "Each thing gets its own block. Good for browsing."],
      rows: ["Rows", "Quick to scan and compare."],
      carousel: ["Carousel", "Swipe or scroll sideways. People often miss the last ones."],
      timeline: ["Timeline", "In order along a line. Only when order matters."],
    },
  },
  table: {
    title: "Tables", pick: "one", view: "table", wide: true,
    help: "Press a heading to sort.",
    options: {
      ruled: ["Ruled", "Thin lines between rows."],
      striped: ["Striped", "Every other row is tinted. Good for wide tables."],
      grid: ["Full grid", "Lines around every cell. Like a spreadsheet."],
      plain: ["Plain", "Space alone separates the rows."],
      cards: ["Row cards", "Each row is its own card. Works on phones."],
    },
  },
  dialog: {
    title: "Asking and confirming", pick: "one", view: "dialog", wide: true,
    help: "Open each one to see it on the page.",
    options: {
      centre: ["Centred box", "Interrupts. For decisions that matter."],
      panel: ["Side panel", "Keeps the page in view while you work."],
      sheet: ["Bottom sheet", "Slides up within thumb’s reach."],
      popover: ["Pop-over", "A small box beside the thing you pressed."],
      inline: ["In place", "The question opens where you are. Nothing is covered."],
      full: ["Full screen", "Takes over. For longer tasks on a phone."],
    },
  },
  notice: {
    title: "Telling people something happened", pick: "one", view: "notice", wide: true,
    options: {
      toast: ["Toast", "A brief message in the corner. Easily missed, so never for errors."],
      banner: ["Banner", "Across the top until it is closed."],
      inline: ["Beside the action", "Appears right where you pressed."],
      badge: ["Counter", "A number on an icon. Quiet, for things that can wait."],
    },
  },
  loading: {
    title: "Waiting", pick: "one", view: "loading",
    help: "Press the button to see the wait.",
    options: {
      skeleton: ["Outline first", "The shape of the content appears before the content."],
      spinner: ["Spinner", "Says something is happening, but not how long."],
      bar: ["Progress bar", "Shows how far along it is. Best for longer waits."],
      button: ["Inside the button", "The button you pressed shows the wait."],
    },
  },
  layout: {
    title: "Page layout", pick: "one", view: "layout",
    options: {
      single: ["Single column", "One thing after another. Simple on every screen."],
      columns: ["Column grid", "Even columns. Predictable and easy to scan."],
      split: ["Split screen", "Two equal halves, side by side."],
      tiles: ["Tiles", "Blocks of different sizes, packed together."],
      masonry: ["Masonry", "Columns of uneven blocks. Suits pictures."],
      asymmetric: ["Asymmetric", "Deliberately off balance, to pull the eye."],
      detail: ["List and detail", "Pick on the left, read on the right. Suits working tools."],
      full: ["Full width", "Content reaches every edge of the screen."],
    },
  },
  screen: {
    title: "Leading screen size", pick: "one", view: "screen",
    help: "It has to work well on every size. This is the one that gets designed first.",
    options: {
      phone: ["Phone first", "Most people will use it on the move."],
      tablet: ["Tablet first", "Used in the hand, on a counter or on site."],
      desktop: ["Desktop first", "Most people will use it at a desk."],
      wall: ["Big screen first", "Read from across a room."],
      equal: ["Phone and desktop equally", "Both are designed side by side."],
    },
  },
  motion: {
    title: "Amount of motion", pick: "one", view: "amount", tunes: ["speed"],
    help: "Press the button. If your device asks for less motion, you see the calmer version.",
    options: {
      still: ["Still", "Things change with a plain fade."],
      subtle: ["Subtle", "Small movements you feel more than see."],
      lively: ["Lively", "Clear movement that shows what changed."],
      playful: ["Playful", "Bounce and overshoot. Easy to overdo."],
      cinematic: ["Cinematic", "Slow and dramatic. For showing off, not for everyday tasks."],
    },
  },
  technique: {
    title: "Motion techniques", pick: "many",
    help: "Choose as many as you like. Anything you leave out is off limits.",
    options: {
      pulse: ["Pulse to confirm", "A brief pulse on the thing you pressed shows that it worked."],
      expand: ["Expand the same element", "The card you press grows into the next view, so you never lose your place."],
      crossfade: ["Crossfade icons with blur", "One icon softly blurs into the next."],
      rubber: ["Rubber band past the edge", "Pull past the end and it stretches, then springs back. Drag it."],
      mask: ["Reveal with masks", "A moving edge uncovers the content."],
      stage: ["Stage the focus", "One thing stands out while the rest wait. Press one."],
      page: ["Page transitions", "Pages slide, so forward and back feel different."],
      scroll: ["Scroll-led story", "Things change as you scroll. Scroll inside the box."],
      stagger: ["One after another", "Items arrive in turn, which leads the eye down the list."],
      lift: ["Lift on hover", "The card rises to meet the pointer."],
      shake: ["Shake when it’s wrong", "A short shake says no. Send it empty."],
      tilt: ["Tilt towards the pointer", "The card leans as you move over it."],
    },
  },
  tone: {
    title: "Tone of voice", pick: "one", view: "words",
    options: {
      formal: ["Formal", "Measured and exact."],
      plain: ["Plain", "Says it simply."],
      friendly: ["Friendly", "Like someone who works there."],
      caring: ["Reassuring", "Calms nerves first. Suits health, money and first-timers."],
      bold: ["Confident", "Short, strong and sure of itself."],
      playful: ["Playful", "Has a joke ready. Drop it when things go wrong."],
    },
  },
  length: {
    title: "How much to say", pick: "one", view: "words",
    options: {
      brief: ["Brief", "The least that still makes sense."],
      explain: ["Explanatory", "Gives the reason as well."],
      ask: ["Brief, with more on request", "The detail is one press away."],
    },
  },
};

// [label, min, max, step, starting value, how to say the value]
export const tunes = {
  hue: ["Brand colour", 0, 355, 5, 215, (v) => hueName(v)],
  strength: ["Colour strength", 30, 150, 10, 100, (v) => `${v}%`],
  scale: ["Headline size", 100, 170, 5, 125, (v) => `${(v / 100).toFixed(2)}×`],
  text: ["Reading size", 14, 22, 1, 16, (v) => `${v} px`],
  measure: ["Longest line of text", 45, 80, 5, 65, (v) => `${v} letters`],
  radius: ["Corner roundness", 0, 28, 1, 8, (v) => (v ? `${v} px` : "Square")],
  line: ["Line thickness", 1, 5, 1, 1, (v) => `${v} px`],
  icon: ["Icon size", 16, 48, 2, 26, (v) => `${v} px`],
  height: ["Button and field height", 36, 64, 2, 44, (v) => `${v} px`],
  space: ["Space between things", 50, 150, 5, 100, (v) => (v < 80 ? "Tight" : v > 115 ? "Generous" : "Even")],
  weight: ["Largest image file", 50, 500, 50, 200, (v) => `${v} KB`],
  speed: ["Speed of a movement", 100, 600, 20, 280, (v) => `${v} ms`],
};

const hueNames = [[20, "Red"], [45, "Red-orange"], [70, "Orange"], [100, "Yellow"], [130, "Lime"], [165, "Green"], [195, "Teal"], [225, "Sea blue"], [255, "Sky blue"], [285, "Blue"], [315, "Violet"], [340, "Magenta"], [361, "Pink"]];
const hueName = (v) => hueNames.find(([end]) => v < end)[1];

export const families = [
  ["look", "Look", "What people notice first.", ["style", "scheme", "mode", "type", "depth", "icons", "image"]],
  ["controls", "Controls", "What people press, type in and choose from.", ["button", "form", "choice", "selected", "holder", "area", "toggle", "nav"]],
  ["content", "Content", "How things are laid out, shown and announced.", ["layout", "screen", "sections", "collection", "table", "dialog", "notice", "loading"]],
  ["feel", "Feel", "How it moves and how it speaks.", ["motion", "technique", "tone", "length"]],
];

// Used until you choose a style or answer a question.
export const start = {
  scheme: "accent", mode: "auto", type: "single", depth: "flat", image: "illustration", icons: "outlined",
  button: "filled", form: "boxed", choice: "radios", selected: "shade", holder: "none", area: "whole", toggle: "switch", nav: "top",
  layout: "columns", screen: "equal", sections: "tabs", collection: "cards", table: "ruled", dialog: "centre", notice: "inline", loading: "skeleton",
  motion: "lively", tone: "plain", length: "brief",
};

export const alwaysDrawn = [
  ["empty", "Nothing yet", "Says what goes here and how to start."],
  ["error", "Something to fix", "Says what is wrong, beside the problem. Fix the address and it clears."],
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
  caring: { h: "Your first walk, made easy", brief: "Go at your own pace. We’ll wait.", explain: "Go at your own pace, and we’ll wait. A guide is with you throughout, and you can turn back at any point.", b: "Save me a place" },
  bold: { h: "Walk the edge.", brief: "Six miles. One coast. Saturday.", explain: "Six miles. One coast. Every Saturday, with a guide who knows each step, so all you do is turn up.", b: "Get your place" },
};
