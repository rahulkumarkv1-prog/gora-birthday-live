(() => {
  // src/components/Sky.jsx
  var noise = (i) => (Math.sin(i * 87.6) * 43758.54 % 1 + 1) % 1;
  var list = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));
  function Lapland() {
    return /* @__PURE__ */ previewElement("svg", { className: "lapland", viewBox: "0 0 1200 310", preserveAspectRatio: "none" }, /* @__PURE__ */ previewElement("defs", null, /* @__PURE__ */ previewElement("linearGradient", { id: "drift", x2: "0", y2: "1" }, /* @__PURE__ */ previewElement("stop", { stopColor: "#edffff" }), /* @__PURE__ */ previewElement("stop", { offset: "1", stopColor: "#8ea9db" })), /* @__PURE__ */ previewElement("g", { id: "spruce" }, /* @__PURE__ */ previewElement("path", { fill: "currentColor", d: "M-3 0V-16L-28 -12L-14 -39L-23 -36L-10 -65L-16 -62L0 -110L16 -62L10 -65L23 -36L14 -39L28 -12L3 -16V0Z" }), /* @__PURE__ */ previewElement("path", { fill: "#bcdef9", d: "M0 -110L-16 -65L-4 -75L1 -72L10 -76ZM-7 -62L-23 -36L-9 -44L-3 -42L8 -48L0 -46ZM-13 -34L-28 -12L-15 -19L-10 -17L2 -26L-7 -24Z" }))), /* @__PURE__ */ previewElement("path", { fill: "#809cd4", d: "M0 75Q140 46 337 119T708 127T1200 52V310H0Z" }), /* @__PURE__ */ previewElement("path", { fill: "#506fa1", d: "M0 127Q158 69 353 141T794 140T1200 116V310H0Z" }), list(110, (i) => /* @__PURE__ */ previewElement("use", { key: i, href: "#spruce", color: "#254571", transform: `translate(${i * 11} ${162 + 32 * Math.sin(i / 25)}) scale(${0.18 + noise(i) * 0.48})` })), /* @__PURE__ */ previewElement("path", { fill: "#a5c2eb", d: "M0 128Q443 242 753 162T1200 138V310H0Z" }), /* @__PURE__ */ previewElement("path", { fill: "#cfeafb", d: "M0 160Q289 124 612 189T1200 147V310H0Z" }), [12, 44, 97, 130, 155, 189, 238, 272, 952, 1006, 1093, 1144, 1180].map((x, i) => /* @__PURE__ */ previewElement("use", { key: x, color: "#163355", href: "#spruce", transform: `translate(${x} ${189 + noise(i) * 22}) scale(${0.62 + noise(i + 11) * 1.07})` })), /* @__PURE__ */ previewElement("path", { fill: "url(#drift)", d: "M0 178Q238 226 567 202T1200 190V310H0Z" }), /* @__PURE__ */ previewElement("path", { fill: "#f8faff", opacity: ".48", d: "M0 215Q300 272 655 221T1200 219Q934 203 695 242T0 257Z" }));
  }
  function Cabin() {
    return /* @__PURE__ */ previewElement("svg", { className: "cabin", viewBox: "0 0 210 142" }, /* @__PURE__ */ previewElement("path", { fill: "#40273c", d: "M18 128V73L67 21L193 74V128Z" }), /* @__PURE__ */ previewElement("path", { fill: "#84434a", d: "M19 126V74L66 24L113 74V126Z" }), /* @__PURE__ */ previewElement("path", { fill: "#32253d", d: "M4 83L66 11H154L207 83H112L66 32L15 86ZM130 33V4H146V36Z" }), /* @__PURE__ */ previewElement("path", { fill: "#daeaff", d: "M1 74L61 6Q64 4 70 4H158L209 73Q190 83 175 75Q152 85 129 75L114 76L66 22L10 82Z" }), /* @__PURE__ */ previewElement("path", { fill: "#a0bde9", d: "M66 9L113 76L161 75L91 49Z" }), /* @__PURE__ */ previewElement("g", { fill: "#ffcb71", stroke: "#50283c", strokeWidth: "3", style: { filter: "drop-shadow(0 0 6px #ff9733)" } }, /* @__PURE__ */ previewElement("rect", { x: "55", y: "51", width: "19", height: "17" }), [26, 80, 125, 162].map((x) => /* @__PURE__ */ previewElement("rect", { x, y: "86", width: "22", height: "25", key: x })), /* @__PURE__ */ previewElement("rect", { x: "55", y: "83", width: "19", height: "44" })), /* @__PURE__ */ previewElement("path", { fill: "#effaff", d: "M1 133Q19 118 48 123T107 122T154 126Q185 115 209 132Q139 144 1 133" }));
  }
  function Ride() {
    return /* @__PURE__ */ previewElement("svg", { className: "ride", viewBox: "0 0 360 108" }, /* @__PURE__ */ previewElement("defs", null, /* @__PURE__ */ previewElement("g", { id: "husky", fill: "#162641" }, /* @__PURE__ */ previewElement("path", { d: "M14 30Q-7 15 6 6Q13 1 19 11Q6 8 14 17L24 20L49 22L64 11L63 0L71 7L77 2L79 12L90 16L87 21L76 22L63 39L48 42L28 39L13 42Z" }), /* @__PURE__ */ previewElement("path", { fill: "#f5fbff", d: "M23 30Q45 40 60 27L69 13L77 19L88 17L85 20L74 21L63 37Q45 43 23 30" }), /* @__PURE__ */ previewElement("path", { fill: "#d53655", d: "M54 17L62 38L65 35L58 15ZM28 23L53 29L54 26Z" }), /* @__PURE__ */ previewElement("path", { className: "stride", d: "M18 34L8 50L0 55L12 55L26 37M52 37L76 52L84 50L61 32Z" }), /* @__PURE__ */ previewElement("path", { className: "stride reverse", d: "M16 34L36 54L45 53L24 31M57 34L44 54L53 54L65 35Z" }))), /* @__PURE__ */ previewElement("ellipse", { cx: "176", cy: "99", rx: "171", ry: "5", fill: "#5578ac", opacity: ".34" }), /* @__PURE__ */ previewElement("path", { fill: "none", stroke: "#20344d", strokeWidth: "2", d: "M91 69Q124 88 190 69L294 68" }), /* @__PURE__ */ previewElement("use", { href: "#husky", x: "133", y: "42" }), /* @__PURE__ */ previewElement("use", { href: "#husky", x: "238", y: "42" }), /* @__PURE__ */ previewElement("g", { className: "riders" }, /* @__PURE__ */ previewElement("path", { fill: "#1b2844", d: "M27 89L34 55L23 41Q15 31 22 25L26 21Q36 16 42 25L45 33L40 38L59 50L55 55L38 48L46 65L39 91Z" }), /* @__PURE__ */ previewElement("path", { fill: "#cb294d", d: "M21 33L40 37L39 41L19 38L2 45L0 40ZM21 27Q25 9 40 21L43 26Z" }), /* @__PURE__ */ previewElement("path", { fill: "#922546", d: "M54 78L52 54Q55 45 61 45L64 36Q75 28 80 41L78 49L89 68L98 73Z" }), /* @__PURE__ */ previewElement("path", { d: "M48 46L58 88H98L116 62M20 93H112Q125 91 126 80M58 89L54 94M94 89V94", fill: "none", stroke: "#522138", strokeWidth: "5" }), /* @__PURE__ */ previewElement("path", { fill: "#864539", d: "M55 65L108 72L99 86H58Z" }), /* @__PURE__ */ previewElement("path", { fill: "#ffe3ad", d: "M55 68L107 74L105 77L56 72Z" })));
  }
  function Sky() {
    return /* @__PURE__ */ previewElement("div", { className: "sky", "aria-hidden": "true" }, /* @__PURE__ */ previewElement("canvas", { className: "aurora", width: "640", height: "300" }), /* @__PURE__ */ previewElement("div", { className: "haze" }), /* @__PURE__ */ previewElement("div", { className: "comet" }), /* @__PURE__ */ previewElement("div", { className: "comet second" }), /* @__PURE__ */ previewElement("div", { className: "moon" }), list(105, (i) => /* @__PURE__ */ previewElement("i", { key: i, className: "star", style: { left: `${noise(i + 1) * 100}%`, top: `${noise(i + 9) * 85}%`, animationDelay: `-${i * 0.67}s`, width: i % 5 ? 2 : 10 } })), /* @__PURE__ */ previewElement("div", { className: "landscape" }, /* @__PURE__ */ previewElement(Lapland, null), /* @__PURE__ */ previewElement(Cabin, null), /* @__PURE__ */ previewElement(Ride, null)), /* @__PURE__ */ previewElement("div", { className: "petals" }, list(
      17,
      (i) => /* @__PURE__ */ previewElement("b", { key: i, style: { left: `${noise(i + 4) * 100}%`, animationDelay: `-${i * 3.45}s`, animationDuration: `${9 + i % 6}s` } })
    )), list(48, (i) => /* @__PURE__ */ previewElement("span", { key: i, className: i % 12 ? "snow" : "heart", style: { left: `${noise(i + 2) * 100}%`, animationDelay: `-${i * 4.4}s`, animationDuration: `${9 + i % 11}s`, width: 2 + i % 5 } }, i % 12 ? "" : "\u2665")));
  }

  // src/config/siteConfig.js
  var name = "Gora";
  var heart = "\u2764\uFE0F";
  var siteConfig_default = {
    name,
    birthday: "22 December 2026",
    theme: { ink: "#302347", rose: "#a32956", sky: "#061434", blush: "#625f9d", gold: "#ffda98" },
    music: { enabled: true, volume: 0.48, track: "dusk.wav", click: "click.wav", pop: "pop.wav", wish: "wish.wav" },
    intro: "Something special has been created just for you\u2026",
    greeting: "Happy Birthday,",
    open: `Open Your Surprise ${heart}`,
    balloons: "Let\u2019s Start Your Celebration!",
    pop: "Pop all 4 balloons to unlock your surprise!",
    balloonWishes: [
      "Apke Mummy Papa Bhai Bhabi Radhika Hmesa Khush and Healthy Rahe",
      "Apke Saare sapne Pure ho, May Mahakal Bless you with every Happiness",
      "Mahakal Aaane vali saari muskilo ko assan krde apke liye",
      "Ap ese hi bht saare birthday manate jao\nKhub khush raho, khoob paise kamao and khoob saara jiyo, mere saath?"
    ],
    makeWish: "Make a wish, ek ap maang skte ho",
    cake: `Make a Wish, ${name}! \u{1F382}`,
    blow: "Tap to blow out your candles!",
    tryAgain: `${name} Nhi Bhuji Beta,`,
    prompt: "Lambi Saans Lo and fr se funk Maro",
    retry: "Blow harder! \u{1F4A8}",
    wish: `May Mahakal Blessed you with every little wish , every little dream jo tumne dekhe , ${name} You deserve all the happiness in the world`,
    flowers: "A Little Something Just for You \u{1F339}",
    roses: "If I could send you a thousand roses, I still wouldn\u2019t have enough to show how special you are to me.",
    memories: `Some Sweet Moments ${heart}`,
    photos: [
      ["photo-01.jpg", "Where it all began"],
      ["photo-02.jpg", "That smile of yours"],
      ["photo-03.jpg", "Just us two"],
      ["photo-04.jpg", "Our little adventures"],
      ["photo-05.jpg", "A day worth keeping"],
      ["photo-06.jpg", "Laughing until it hurts"],
      ["photo-07.jpg", "My favourite view"],
      ["photo-08.jpg", "One more sunset"],
      ["photo-09.jpg", "The long way home"],
      ["photo-10.jpg", "A little bit of magic"],
      ["photo-11.jpg", "Lost in conversation"],
      ["photo-12.jpg", "Together feels like home"],
      ["photo-13.jpg", "An ordinary, perfect day"],
      ["photo-14.jpg", "If time could stand still"],
      ["photo-15.jpg", "So many more to come"]
    ],
    letterTitle: "A Message From My Heart",
    celebration: `Happy Birthday, ${name}!`,
    proposal: [
      `${name}, before this beautiful day ends\u2026`,
      "There is something I\u2019ve been wanting to ask you.",
      "I don\u2019t just want to celebrate your birthdays with you.",
      "I want to celebrate every birthday, every anniversary, every little achievement and every ordinary day with you.",
      "I want to travel the world with you, laugh with you, stand beside you through difficult times, build a beautiful home together and grow old holding your hand.",
      "I want you to be my today, my tomorrow and my forever.",
      "I don\u2019t know what the future holds, but I know who I want beside me in it."
    ],
    question: `${name.toUpperCase()}, WILL YOU MARRY ME? \u{1F48D}`,
    answers: [`YES ${heart}`, "YES, FOREVER \u{1F48D}"],
    finale: [`YOU JUST MADE ME THE HAPPIEST PERSON ALIVE! ${heart}`, `Here\u2019s to our forever, ${name}.`, `Happy Birthday, My Future Wife. I Love You. ${heart}`]
  };

  // src/components/Gifts.jsx
  function CakeDetails() {
    return /* @__PURE__ */ previewElement("defs", null, /* @__PURE__ */ previewElement("linearGradient", { id: "velour" }, ["#aa365d", "#ef7799", "#ffb4be", "#f58ba6", "#bf4569", "#882e58"].map((color, i) => /* @__PURE__ */ previewElement("stop", { key: color, offset: i / 5, stopColor: color }))), /* @__PURE__ */ previewElement("linearGradient", { id: "gilding" }, ["#ab5a28", "#ffdb79", "#fff6d1", "#d39341", "#ffe3a2", "#a55825"].map((color, i) => /* @__PURE__ */ previewElement("stop", { key: color, offset: i / 5, stopColor: color }))), /* @__PURE__ */ previewElement("linearGradient", { id: "ganache", x2: "0", y2: "1" }, /* @__PURE__ */ previewElement("stop", { stopColor: "#fffdf4" }), /* @__PURE__ */ previewElement("stop", { offset: ".73", stopColor: "#ffe2ca" }), /* @__PURE__ */ previewElement("stop", { offset: "1", stopColor: "#d99189" })), /* @__PURE__ */ previewElement("radialGradient", { id: "pearl", cx: ".34", cy: ".24", r: ".78" }, /* @__PURE__ */ previewElement("stop", { stopColor: "white" }), /* @__PURE__ */ previewElement("stop", { offset: ".55", stopColor: "#fff2d2" }), /* @__PURE__ */ previewElement("stop", { offset: "1", stopColor: "#d29583" })), /* @__PURE__ */ previewElement("radialGradient", { id: "fruit", cx: ".32", cy: ".28", r: ".75" }, /* @__PURE__ */ previewElement("stop", { stopColor: "#ff9084" }), /* @__PURE__ */ previewElement("stop", { offset: ".45", stopColor: "#f82843" }), /* @__PURE__ */ previewElement("stop", { offset: "1", stopColor: "#8d0b39" })), /* @__PURE__ */ previewElement("g", { id: "cream" }, /* @__PURE__ */ previewElement("path", { fill: "url(#pearl)", d: "M-12 1Q-14 -5 -9 -9Q-9 -15 -1 -17L5 -22Q3 -16 9 -12Q15 -9 12 -4Q17 5 4 6Q-8 8 -12 1" }), /* @__PURE__ */ previewElement("path", { fill: "none", stroke: "#dda390", opacity: ".7", strokeWidth: "1.4", d: "M-10 2Q-12 -4 -3 -9T4 -20M-4 5Q-6 -1 3 -6T6 -15M4 5Q12 1 10 -9" })), /* @__PURE__ */ previewElement("g", { id: "strawberry" }, /* @__PURE__ */ previewElement("path", { fill: "url(#fruit)", d: "M-15 -19C-14 -35 12 -36 15 -20Q16 -7 0 5Q-15 -6 -15 -19" }), /* @__PURE__ */ previewElement("path", { fill: "#277657", d: "M-2 -30L-11 -36L-7 -30L-18 -25L-4 -27L-7 -21L2 -27L10 -22L7 -29L16 -28L5 -33L8 -38Z" }), [-9, -3, 3, 9].map((x, i) => /* @__PURE__ */ previewElement("g", { key: x, fill: "#ffe399", transform: `translate(${x} ${i % 2 * 3})` }, /* @__PURE__ */ previewElement("ellipse", { cy: "-22", rx: ".9", ry: "1.6" }), /* @__PURE__ */ previewElement("ellipse", { cy: "-15", rx: ".9", ry: "1.6" }), Math.abs(x) < 8 && /* @__PURE__ */ previewElement("ellipse", { cy: "-9", rx: ".9", ry: "1.6" }))), /* @__PURE__ */ previewElement("ellipse", { cx: "-9", cy: "-19", rx: "2", ry: "4", fill: "white", opacity: ".48" })), /* @__PURE__ */ previewElement("g", { id: "blueberry" }, /* @__PURE__ */ previewElement("circle", { r: "8", fill: "#272048" }), /* @__PURE__ */ previewElement("circle", { cx: "-1", cy: "-2", r: "6", fill: "#544c88" }), /* @__PURE__ */ previewElement("circle", { cx: "-3", cy: "-4", r: "2", fill: "#b0b7e9" }), /* @__PURE__ */ previewElement("circle", { cx: "2", cy: "-2", r: "2.5", fill: "#211635" })));
  }
  function Tier({ upper = false }) {
    return /* @__PURE__ */ previewElement("g", { transform: upper ? "translate(170 101) scale(.71 .87)" : "translate(170 175)" }, /* @__PURE__ */ previewElement("g", { className: `tier ${upper ? "upper" : ""}` }, /* @__PURE__ */ previewElement("path", { fill: "url(#velour)", d: "M-131 0H131V85C131 122 -131 122 -131 85Z" }), /* @__PURE__ */ previewElement("path", { d: "M-131 73C-131 111 131 111 131 73V84C131 122 -131 122 -131 84Z", fill: "url(#gilding)" }), /* @__PURE__ */ previewElement("path", { fill: "#a932544d", d: "M-131 0H131V21Q100 47 0 42T-131 19Z" }), Array.from({ length: 39 }, (_, i) => {
      const angle = Math.PI * i / 38;
      return /* @__PURE__ */ previewElement("circle", { key: i, cx: 128 * Math.cos(angle), cy: 86 + 26 * Math.sin(angle), r: "5.2", fill: "url(#pearl)" });
    }), /* @__PURE__ */ previewElement("path", { fill: "url(#ganache)", d: "M-131 0C-131 -32 131 -32 131 0V32Q125 47 120 32V26Q113 19 109 31V58C107 71 97 69 97 56V37Q91 29 86 38Q81 59 73 42Q65 31 59 45V57Q54 71 47 57V44Q44 37 34 43Q5 54 -26 42Q-38 39 -39 48V68Q-46 80 -52 67V45Q-55 37 -63 41Q-72 58 -79 44V36Q-87 27 -92 40V52Q-99 67 -105 53V32Q-110 22 -115 28Q-124 44 -131 27Z" }), /* @__PURE__ */ previewElement("ellipse", { rx: "131", ry: "26", fill: "#fff2e2" }), /* @__PURE__ */ previewElement("ellipse", { cy: "1", rx: "115", ry: "21", fill: "#f6cab4" }), /* @__PURE__ */ previewElement("ellipse", { cy: "-1", rx: "112", ry: "19", fill: "#ffece1" }), [-1, 1].map((side) => /* @__PURE__ */ previewElement("g", { key: side, transform: `scale(${side} 1)` }, /* @__PURE__ */ previewElement("path", { d: "M20 55Q71 115 126 39", stroke: "url(#gilding)", strokeWidth: "2.5", fill: "none" }), [31, 52, 69, 86, 108, 121].map((x, i) => /* @__PURE__ */ previewElement("circle", { key: x, cx: x, cy: [73, 62, 87, 57, 75, 53][i], r: i % 2 ? 2 : 3.4, fill: "url(#gilding)" })))), !upper && /* @__PURE__ */ previewElement("path", { d: "M0 99C-71 55 -17 31 0 53C17 31 71 55 0 99Z", fill: "#95244b", stroke: "url(#gilding)", strokeWidth: "4" }), Array.from({ length: 13 }, (_, i) => {
      const a = Math.PI * i / 12;
      return /* @__PURE__ */ previewElement("use", { key: i, href: "#cream", transform: `translate(${122 * Math.cos(a)} ${21 * Math.sin(a)}) scale(.88)` });
    }), (upper ? [-108, -54, 0, 54, 108] : [-116, 116]).map((x, i) => /* @__PURE__ */ previewElement("g", { key: x, transform: `translate(${x} ${22 - x * x / 820})` }, /* @__PURE__ */ previewElement("use", { href: "#strawberry", transform: `rotate(${i % 2 ? 14 : -16})` }), /* @__PURE__ */ previewElement("use", { href: "#blueberry", x: "13", y: "2" })))));
  }
  function Cake({ out = false }) {
    return /* @__PURE__ */ previewElement("div", { className: `cake ${out ? "out" : ""}`, "aria-hidden": "true" }, /* @__PURE__ */ previewElement("svg", { viewBox: "0 0 340 350" }, /* @__PURE__ */ previewElement(CakeDetails, null), /* @__PURE__ */ previewElement("ellipse", { cx: "170", cy: "337", rx: "83", ry: "11", fill: "url(#gilding)" }), /* @__PURE__ */ previewElement("path", { fill: "url(#ganache)", d: "M117 294H223Q167 324 243 335Q170 351 97 335Q173 324 117 294" }), /* @__PURE__ */ previewElement("ellipse", { cx: "170", cy: "275", rx: "160", ry: "36", fill: "url(#gilding)" }), /* @__PURE__ */ previewElement("ellipse", { cx: "170", cy: "269", rx: "160", ry: "35", fill: "url(#pearl)" }), /* @__PURE__ */ previewElement("ellipse", { cx: "170", cy: "269", rx: "148", ry: "29", stroke: "url(#gilding)", strokeWidth: "3", fill: "#e7bba5" }), /* @__PURE__ */ previewElement(Tier, null), /* @__PURE__ */ previewElement(Tier, { upper: true })), /* @__PURE__ */ previewElement("span", { className: "monogram" }, siteConfig_default.name.charAt(0)), [-1, 0, 1].map((i) => /* @__PURE__ */ previewElement("div", { className: "candle", key: i, style: { left: `${50 + i * 16}%`, top: i ? "15%" : "10%" } }, /* @__PURE__ */ previewElement("i", null), /* @__PURE__ */ previewElement("b", null))));
  }
  function Bouquet() {
    return /* @__PURE__ */ previewElement("div", { className: "bouquet", "aria-hidden": "true" }, /* @__PURE__ */ previewElement("div", { className: "wrap" }), [-68, -45, -15, 18, 45, 68].map((a) => /* @__PURE__ */ previewElement("i", { key: a, style: { transform: `rotate(${a}deg)` } })), [[77, 62], [192, 61], [135, 42], [43, 104], [233, 109], [93, 107], [180, 111], [136, 135]].map(([x, y], i) => /* @__PURE__ */ previewElement("div", { key: x, className: "rose", style: { left: x, top: y, animationDelay: `${0.12 * i}s`, "--tone": i % 3 === 1 ? "#ec7097" : "#ba123f" } }, Array.from({ length: 14 }, (_, j) => /* @__PURE__ */ previewElement("b", { key: j, style: { transform: `rotate(${j * 137}deg) translateY(${18 - j * 1.31}px) scale(${1 - j * 0.057})` } })))), /* @__PURE__ */ previewElement("strong", null, "\u2665"));
  }
  function Ring() {
    return /* @__PURE__ */ previewElement("div", { className: "box", "aria-hidden": "true" }, /* @__PURE__ */ previewElement("svg", { className: "constellation", viewBox: "0 0 360 265" }, /* @__PURE__ */ previewElement(
      "path",
      {
        d: "M180 253L81 193L24 125L17 64L54 19L117 12L155 33L180 65L210 29L254 12L311 29L342 71L331 131L272 199Z",
        fill: "none",
        stroke: "#ffdfa8",
        strokeWidth: "1"
      }
    ), [[81, 193], [24, 125], [17, 64], [54, 19], [117, 12], [155, 33], [180, 65], [210, 29], [254, 12], [311, 29], [342, 71], [331, 131], [272, 199]].map(([x, y], i) => /* @__PURE__ */ previewElement("g", { key: x, transform: `translate(${x} ${y})` }, /* @__PURE__ */ previewElement("circle", { r: "2.4", fill: "#fff4cc" }), /* @__PURE__ */ previewElement("path", { d: "M0 -11L2 -2L9 0L2 2L0 11L-2 2L-9 0L-2 -2Z", fill: "#fff7dc", style: { animationDelay: `${i * 0.13}s` } })))), /* @__PURE__ */ previewElement("div", { className: "lid" }), /* @__PURE__ */ previewElement("div", { className: "band" }, /* @__PURE__ */ previewElement("svg", { width: "62", height: "49", viewBox: "0 0 62 49" }, /* @__PURE__ */ previewElement("path", { fill: "#fff", d: "M1 14L13 1H49L61 14L31 48Z" }), /* @__PURE__ */ previewElement("path", { fill: "#a4c3ec", d: "M1 14H17L31 48ZM45 14L31 48L61 14M17 14L31 1L45 14" }), /* @__PURE__ */ previewElement("path", { fill: "#eedaff", d: "M13 1L17 14L31 1M45 14L49 1H31M17 14H45L31 48" }), /* @__PURE__ */ previewElement("path", { fill: "none", stroke: "#fff", d: "M1 14H61M13 1L31 48L49 1" }))), /* @__PURE__ */ previewElement("div", { className: "velvet" }, /* @__PURE__ */ previewElement("span", null, siteConfig_default.name.charAt(0))));
  }

  // src/components/Gallery.jsx
  function Photo({ index, large = false }) {
    const [file, caption] = siteConfig_default.photos[index];
    return /* @__PURE__ */ previewElement("figure", { className: large ? "large" : "", "data-photo": index }, /* @__PURE__ */ previewElement("div", { className: "photo", style: { "--hue": `${index * 32}deg` } }, /* @__PURE__ */ previewElement("span", { "aria-hidden": "true" }, "\u2726\u3000\u263E\u3000\u2727"), /* @__PURE__ */ previewElement(
      "img",
      {
        src: `${"./public/"}images/${encodeURIComponent(file)}`,
        alt: caption,
        onError: (e) => {
          e.currentTarget.hidden = true;
        }
      }
    )), /* @__PURE__ */ previewElement("figcaption", null, caption));
  }
  var start;
  function Gallery({ state, change, next }) {
    const { index, large, playing } = state;
    const n = siteConfig_default.photos.length;
    const shift = (delta) => change({ index: (index + delta + n) % n });
    const swipe = {
      onTouchStart: (e) => {
        start = e.touches[0].clientX;
      },
      onTouchEnd: (e) => {
        const dx = e.changedTouches[0].clientX - start;
        if (Math.abs(dx) > 45) shift(dx < 0 ? 1 : -1);
      }
    };
    const close = () => change({ large: false, playing: false });
    const controls = /* @__PURE__ */ previewElement("div", { className: "row" }, /* @__PURE__ */ previewElement("button", { className: "circle", "aria-label": "Previous photo", onClick: () => shift(-1) }, "\u2039"), /* @__PURE__ */ previewElement("span", { "aria-live": "polite" }, index + 1, " / ", n), /* @__PURE__ */ previewElement("button", { className: "circle", "aria-label": "Next photo", onClick: () => shift(1) }, "\u203A"), /* @__PURE__ */ previewElement("button", { className: "glass", onClick: () => change({ large: true, playing: !playing }) }, playing ? "Pause" : "Slideshow"));
    if (large) return /* @__PURE__ */ previewElement(
      "div",
      {
        className: "viewer",
        role: "dialog",
        "aria-label": "Photo viewer",
        ...swipe,
        onKeyDown: (e) => {
          if (e.key === "Escape") close();
          if (e.key === "ArrowLeft") shift(-1);
          if (e.key === "ArrowRight") shift(1);
        }
      },
      /* @__PURE__ */ previewElement("button", { className: "circle close", "aria-label": "Close photo", onClick: close }, "\xD7"),
      /* @__PURE__ */ previewElement(Photo, { key: index, index, large: true }),
      controls
    );
    return /* @__PURE__ */ previewElement(previewFragment, null, /* @__PURE__ */ previewElement("h1", null, siteConfig_default.memories), n > 0 && /* @__PURE__ */ previewElement(previewFragment, null, /* @__PURE__ */ previewElement("div", { className: "cards", ...swipe }, (n > 2 ? [-1, 0, 1] : [0]).map((d) => {
      const i = (index + d + n) % n;
      return /* @__PURE__ */ previewElement("button", { key: `${d}-${i}`, className: `card pos${d}`, onClick: () => change({ index: i, large: true }) }, /* @__PURE__ */ previewElement(Photo, { index: i }));
    })), controls), /* @__PURE__ */ previewElement("button", { className: "primary", onClick: next }, "Continue"));
  }

  // src/effects.js
  var { sin, cos, PI, random } = Math;
  function animateSky() {
    const canvas2 = document.querySelector(".aurora");
    const ctx = canvas2.getContext("2d");
    const ribbons = ["#72ffcf", "#bb98ff", "#79cfff"].map((color) => {
      const g = ctx.createLinearGradient(0, -178, 0, 8);
      g.addColorStop(0, "#416aff00");
      g.addColorStop(0.6, color + "41");
      g.addColorStop(0.89, color + "99");
      g.addColorStop(0.95, color);
      g.addColorStop(1, color + "00");
      return g;
    });
    let frame2, last = -100;
    function paint(now) {
      frame2 = requestAnimationFrame(paint);
      if (now - last < 40) return;
      last = now;
      const t = now * 43e-5;
      ctx.clearRect(0, 0, 640, 300);
      ctx.globalCompositeOperation = "lighter";
      for (let layer = 0; layer < ribbons.length; layer++) {
        ctx.fillStyle = ribbons[layer];
        for (let x = -12; x < 650; x += 3) {
          const u = x / 640;
          const fold = u + 0.028 * sin(18 * u - t) + 0.015 * cos(23 * u + t);
          const wave = sin(fold * 9 + t + layer * 3) + 0.4 * sin(fold * 17 - t * 1.7);
          const y = 98 + 95 * cos(u * PI) ** 2 + 33 * wave - 35 * layer + 9 * sin(33 * fold + t);
          ctx.globalAlpha = Math.max(0.03, 0.31 + 0.12 * sin(x * 7 + layer) + 0.11 * cos(x * 0.11 + t * 3) + 0.08 * wave);
          ctx.setTransform(1, 0, (u - 0.5) * 0.65, 1 + 0.22 * sin(13 * u + t), x, y);
          ctx.fillRect(0, -178, 5, 186);
        }
      }
      ctx.resetTransform();
    }
    function refresh() {
      cancelAnimationFrame(frame2);
      if (!document.hidden) paint(performance.now());
    }
    document.addEventListener("visibilitychange", refresh);
    refresh();
  }
  function revealLetter() {
    const lines = document.querySelectorAll("article p");
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      let delay = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const paragraph = entry.target;
        paragraph.style.animationDelay = `${delay}ms`;
        paragraph.classList.add("written");
        delay += 250;
        observer.unobserve(paragraph);
      }
    }, { rootMargin: "0px 0px -4% 0px" });
    for (const line of lines) {
      line.classList.add("ink");
      observer.observe(line);
    }
    return () => observer.disconnect();
  }
  function focusPhoto(before, index) {
    const photo = document.querySelector(`figure[data-photo="${index}"]`);
    if (!photo || !before) return;
    const after = photo.getBoundingClientRect();
    const dx = before.left - after.left + (before.width - after.width) / 2;
    const dy = before.top - after.top + (before.height - after.height) / 2;
    photo.animate([
      { transform: `translate(${dx}px,${dy}px) scale(${before.width / after.width})`, opacity: 0.8 },
      { transform: "none", opacity: 1 }
    ], { duration: 650, easing: "cubic-bezier(.16,.86,.26,1)" });
  }
  function stardust(x, y) {
    for (let i = 0; i < 10; i++) {
      const spark = document.createElement("span");
      spark.className = "stardust";
      spark.style.left = `${x}px`;
      spark.style.top = `${y}px`;
      spark.setAttribute("aria-hidden", "true");
      document.body.append(spark);
      const a = i * PI / 5;
      const radius = 38 + random() * 64;
      spark.animate([
        { transform: "scale(.2)", opacity: 0 },
        { opacity: 1, offset: 0.2 },
        { transform: `translate(${cos(a) * radius}px,${sin(a) * radius - 30}px) rotate(120deg) scale(.15)`, opacity: 0 }
      ], { duration: 650 + random() * 420, easing: "ease-out" }).onfinish = () => spark.remove();
    }
  }
  var palette = ["#ff7199", "#ffdb83", "#f8ffff", "#b6a6ff", "#83ffe4"];
  var particles = [];
  var canvas;
  var frame;
  function clearEffects() {
    cancelAnimationFrame(frame);
    particles.length = 0;
    canvas?.remove();
    canvas = null;
  }
  function play() {
    if (canvas) return;
    canvas = document.createElement("canvas");
    canvas.className = "sparks";
    canvas.setAttribute("aria-hidden", "true");
    document.body.append(canvas);
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(devicePixelRatio, 1.5);
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    ctx.scale(dpr, dpr);
    function tick(now) {
      if (!particles.length) return clearEffects();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        const t = (now - p.start) / 1e3;
        if (t < 0) continue;
        if (t > p.life) {
          particles.splice(i, 1);
          continue;
        }
        const progress = t / p.life;
        const travel = (1 - Math.exp(-2.9 * t)) / 2.9;
        const x = p.x + p.vx * travel, y = p.y + p.vy * travel + p.gravity * t * t;
        ctx.save();
        ctx.globalAlpha = Math.min(1, (1 - progress) * 2.2);
        ctx.fillStyle = p.color;
        ctx.strokeStyle = p.color;
        if (p.trail) {
          ctx.globalCompositeOperation = "lighter";
          ctx.lineWidth = 1.8 * (1 - progress) + 0.3;
          ctx.beginPath();
          const prev = Math.max(0, t - 0.105);
          const tail = (1 - Math.exp(-2.9 * prev)) / 2.9;
          ctx.moveTo(p.x + p.vx * tail, p.y + p.vy * tail + p.gravity * prev * prev);
          ctx.lineTo(x, y);
          ctx.stroke();
          ctx.fillRect(x - 1, y - 1, 2, 2);
        } else {
          ctx.translate(x, y);
          ctx.rotate(p.spin * t);
          if (p.heart) {
            ctx.font = "17px Georgia";
            ctx.fillText("\u2665", -6, 5);
          } else ctx.fillRect(-3, -5, 6, 10 * cos(t * 8));
        }
        ctx.restore();
      }
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
  }
  function burst(x, y, count = 45) {
    const start3 = performance.now();
    for (let i = 0; i < count; i++) {
      const angle = random() * PI * 2;
      const speed = (0.3 + random()) * (count > 60 ? 870 : 390);
      particles.push({
        start: start3,
        x: x * innerWidth,
        y: y * innerHeight,
        vx: speed * cos(angle),
        vy: speed * sin(angle) - (count > 60 ? 430 : 90),
        gravity: 165,
        life: 0.9 + random() * 1.1,
        spin: random() * 10 - 5,
        heart: i % 4 === 0,
        color: palette[i % 5]
      });
    }
    play();
  }
  function firework(u, v, index) {
    const x = u * innerWidth, y = v * innerHeight, start3 = performance.now();
    const launch = innerHeight * 0.82;
    const color = palette[index % 5];
    particles.push({
      start: start3,
      x,
      y: launch,
      vx: 0,
      vy: (y - launch) * 2.9 / (1 - Math.exp(-2.9 * 0.75)),
      gravity: 0,
      life: 0.75,
      color: "#ffe5ad",
      trail: true
    });
    for (let i = 0; i < 76; i++) {
      const a = i * PI * 2 / 76;
      const speed = Math.min(480, innerWidth * 0.87) * (0.55 + random() * 0.55);
      const heart2 = index % 3 === 2;
      particles.push({
        start: start3 + 750,
        x,
        y,
        trail: true,
        vx: heart2 ? 350 * sin(a) ** 3 : speed * cos(a),
        vy: heart2 ? -22 * (13 * cos(a) - 5 * cos(2 * a) - 2 * cos(3 * a) - cos(4 * a)) : speed * sin(a),
        life: 1.1 + random() * 0.55,
        gravity: 55,
        color: i % 4 ? color : "#fff3c7"
      });
    }
    play();
  }

  // src/Story.jsx
  function Flourish() {
    return /* @__PURE__ */ previewElement("svg", { className: "flourish", "aria-hidden": "true", viewBox: "0 0 270 40", fill: "none", stroke: "currentColor", strokeWidth: "1.25" }, ["translate(0 0)", "translate(270 0) scale(-1 1)"].map((transform) => /* @__PURE__ */ previewElement("g", { key: transform, transform }, /* @__PURE__ */ previewElement("path", { d: "M126 20C96 28 89 7 103 10C117 14 100 35 71 23S23 16 3 23M43 21Q71 37 86 25" }), /* @__PURE__ */ previewElement("path", { d: "M38 11L40 16L45 18L40 20L38 25L36 20L31 18L36 16Z", fill: "currentColor" }))), /* @__PURE__ */ previewElement("path", { d: "M135 32C106 12 130 4 135 16C140 4 164 12 135 32Z", fill: "currentColor" }));
  }
  function Story({ state, change, next, letter, letterError, loadLetter }) {
    const { step, popped, out, opened, question } = state;
    const go = (label) => /* @__PURE__ */ previewElement("button", { className: "primary", onClick: next }, label || "Continue");
    switch (step) {
      case 0:
        return /* @__PURE__ */ previewElement(previewFragment, null, /* @__PURE__ */ previewElement("div", { className: "date" }, siteConfig_default.birthday), /* @__PURE__ */ previewElement("p", { className: "intro" }, siteConfig_default.intro), /* @__PURE__ */ previewElement("h1", { className: "greeting" }, siteConfig_default.greeting, /* @__PURE__ */ previewElement("em", null, siteConfig_default.name, /* @__PURE__ */ previewElement("span", null, "\u2665")), /* @__PURE__ */ previewElement(Flourish, null)), go(siteConfig_default.open));
      case 1:
        return /* @__PURE__ */ previewElement(previewFragment, null, /* @__PURE__ */ previewElement("h1", null, siteConfig_default.balloons), /* @__PURE__ */ previewElement("div", { className: "balloon-note", "aria-live": "polite" }, popped.length ? /* @__PURE__ */ previewElement("p", { key: popped.length, className: "message" }, siteConfig_default.balloonWishes[popped.length - 1]) : /* @__PURE__ */ previewElement("p", null, siteConfig_default.pop), popped.length === 4 && go(siteConfig_default.makeWish)), /* @__PURE__ */ previewElement("div", { className: "balloons" }, ["#fa7299", "#ae83dd", "#ffa670", "#77caca"].map((color, i) => /* @__PURE__ */ previewElement(
          "button",
          {
            key: i,
            disabled: popped.includes(i),
            className: "balloon",
            "data-effect": "pop",
            style: { "--color": color, "--i": i },
            "aria-label": `Pop balloon ${i + 1}`,
            onClick: (e) => {
              const r = e.currentTarget.getBoundingClientRect();
              burst((r.x + r.width / 2) / innerWidth, (r.y + r.height / 2) / innerHeight);
              change({ popped: [...popped, i] });
            }
          },
          /* @__PURE__ */ previewElement("span", null, "\u2665")
        ))), /* @__PURE__ */ previewElement("div", { className: "count", role: "status", hidden: popped.length === 4 }, popped.length, " / 4"));
      case 2:
        return /* @__PURE__ */ previewElement(previewFragment, null, /* @__PURE__ */ previewElement("h1", null, siteConfig_default.cake), /* @__PURE__ */ previewElement(Cake, { out }), out ? /* @__PURE__ */ previewElement(previewFragment, null, /* @__PURE__ */ previewElement("p", { className: "message" }, siteConfig_default.wish), go()) : /* @__PURE__ */ previewElement(previewFragment, null, /* @__PURE__ */ previewElement("button", { className: "primary", "aria-haspopup": "dialog", onClick: () => document.getElementById("second-breath").showModal() }, siteConfig_default.blow), /* @__PURE__ */ previewElement("dialog", { id: "second-breath", "aria-labelledby": "breath-title", "aria-describedby": "breath-hint" }, /* @__PURE__ */ previewElement("h2", { id: "breath-title" }, siteConfig_default.tryAgain), /* @__PURE__ */ previewElement("p", { id: "breath-hint" }, siteConfig_default.prompt), /* @__PURE__ */ previewElement("button", { className: "primary", "data-effect": "wish", onClick: (e) => {
          e.currentTarget.closest("dialog").close();
          const flame = document.querySelector(".candle i").getBoundingClientRect();
          burst(0.5, flame.top / innerHeight, 72);
          change({ out: true });
        } }, siteConfig_default.retry))));
      case 3:
        return /* @__PURE__ */ previewElement(previewFragment, null, /* @__PURE__ */ previewElement("h1", null, siteConfig_default.flowers), /* @__PURE__ */ previewElement(Bouquet, null), /* @__PURE__ */ previewElement("p", { className: "message" }, siteConfig_default.roses), go());
      case 4:
        return /* @__PURE__ */ previewElement(Gallery, { state, change, next });
      case 5:
        return /* @__PURE__ */ previewElement(previewFragment, null, /* @__PURE__ */ previewElement("h1", null, siteConfig_default.letterTitle), !opened ? /* @__PURE__ */ previewElement("button", { className: "envelope", "aria-label": "Open letter", onClick: (e) => {
          e.currentTarget.disabled = true;
          e.currentTarget.classList.add("opening");
          setTimeout(() => change({ opened: true }), 650);
        } }, /* @__PURE__ */ previewElement("span", null, siteConfig_default.name), /* @__PURE__ */ previewElement("b", null, "\u2665")) : letterError ? /* @__PURE__ */ previewElement(previewFragment, null, /* @__PURE__ */ previewElement("p", { role: "alert" }, "The letter couldn\u2019t load."), /* @__PURE__ */ previewElement("button", { className: "primary", onClick: loadLetter }, "Try again")) : !letter ? /* @__PURE__ */ previewElement("p", { role: "status" }, "Opening your letter\u2026") : /* @__PURE__ */ previewElement(previewFragment, null, /* @__PURE__ */ previewElement("article", null, /* @__PURE__ */ previewElement(Flourish, null), letter.split(/\n(?:[ \t]*\n)+/).map((p, i) => /* @__PURE__ */ previewElement("p", { key: i }, p))), go()));
      case 6:
        return /* @__PURE__ */ previewElement(previewFragment, null, /* @__PURE__ */ previewElement("h1", { className: "glow" }, siteConfig_default.celebration), /* @__PURE__ */ previewElement(Cake, null), go("One last surprise"));
      case 7:
        return question ? /* @__PURE__ */ previewElement(previewFragment, null, /* @__PURE__ */ previewElement(Ring, null), /* @__PURE__ */ previewElement("h1", { className: "question" }, siteConfig_default.question), /* @__PURE__ */ previewElement("div", { className: "row answers" }, siteConfig_default.answers.map((a) => /* @__PURE__ */ previewElement("button", { key: a, className: "primary", onClick: next }, a)))) : /* @__PURE__ */ previewElement("div", { className: "promise" }, siteConfig_default.proposal.map((p, i) => /* @__PURE__ */ previewElement("p", { key: i, style: { animationDelay: `${i * 1.65}s` } }, p)), /* @__PURE__ */ previewElement("button", { className: "primary", style: { animationDelay: `${siteConfig_default.proposal.length * 1.65 + 1}s` }, onClick: () => change({ question: true }) }, "Continue"));
      case 8:
        return /* @__PURE__ */ previewElement(previewFragment, null, /* @__PURE__ */ previewElement(Ring, null), /* @__PURE__ */ previewElement("h1", { className: "question" }, siteConfig_default.finale[0]), /* @__PURE__ */ previewElement("p", { className: "forever" }, siteConfig_default.finale[1]), /* @__PURE__ */ previewElement("p", { className: "last" }, siteConfig_default.finale[2]), /* @__PURE__ */ previewElement(Flourish, null), go("Replay from the start"));
    }
  }

  // src/journey.js
  var defaults = { step: 0, popped: [], out: false, opened: false, index: 0, question: false };
  function read(key) {
    try {
      return JSON.parse(sessionStorage.getItem(key));
    } catch (error) {
      console.warn("Cannot restore session", error);
      return null;
    }
  }
  function save(key, value) {
    try {
      sessionStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn("Session storage unavailable", error);
    }
  }
  function start2(render) {
    document.title = `${siteConfig_default.greeting} ${siteConfig_default.name}`;
    for (const [k, v] of Object.entries(siteConfig_default.theme)) document.documentElement.style.setProperty(`--${k}`, v);
    let state = { ...defaults, ...read("birthday-v1"), playing: false, large: false };
    if (state.index >= siteConfig_default.photos.length) state.index = 0;
    let slide, stopLetter, timers = [];
    let letter, letterError;
    async function loadLetter() {
      letterError = false;
      letter = null;
      show();
      try {
        if (location.protocol === "file:") {
          letter = siteConfig_default.offlineLetter;
        } else {
          const response = await fetch(`${"./public/"}message.txt`, { cache: "no-store" });
          if (!response.ok) throw new Error(`Message unavailable (${response.status})`);
          letter = await response.text();
        }
        if (!letter?.trim()) throw new Error("The letter is empty");
        letter = letter.trim().replace(/\r\n?/g, "\n");
      } catch (error) {
        console.error("Could not open the birthday letter", error);
        letterError = true;
      }
      show();
    }
    function show(first = false) {
      document.body.classList.toggle("night", state.step >= 7 || state.large);
      document.body.dataset.step = state.step;
      document.body.classList.toggle("viewing", state.large);
      render({ state, change, next, letter, letterError, loadLetter }, first);
      stopLetter?.();
      if (state.step === 5 && state.opened && letter && !letterError) stopLetter = revealLetter();
      clearTimeout(slide);
      if (state.playing) slide = setTimeout(() => change({ index: (state.index + 1) % siteConfig_default.photos.length }), 4e3);
      if (first) {
        window.scrollTo(0, 0);
        document.querySelector("main").focus({ preventScroll: true });
        timers.forEach(clearTimeout);
        clearEffects();
        if (state.step === 7 && state.question) {
          timers.push(setTimeout(() => {
            const gem = document.querySelector(".band svg").getBoundingClientRect();
            stardust(gem.x + gem.width / 2, gem.y + gem.height / 2);
          }, 2280));
        }
        if (state.step === 6 || state.step === 8) {
          burst(0.5, 0.66, state.step === 8 ? 155 : 105);
          timers = Array.from({ length: 10 }, (_, i) => setTimeout(() => firework(i % 2 ? 0.78 : 0.22, 0.12 + Math.random() * 0.24, i), 330 + i * 650));
        }
      }
      if (state.step === 1 && state.popped.length === 4) timers.push(setTimeout(next, 1e4));
    }
    function next() {
      const scene = document.querySelector("main");
      if (scene.inert) return;
      const advance = () => {
        scene.inert = false;
        change({ ...defaults, step: (state.step + 1) % 9 });
      };
      scene.inert = true;
      scene.animate(
        [{ opacity: 1 }, { opacity: 0, transform: "translateY(-14px) scale(1.045)" }],
        { duration: 290, easing: "cubic-bezier(.5,0,.85,.45)" }
      ).finished.then(advance, advance);
    }
    function change(patch) {
      const photoIndex = patch.index ?? state.index;
      const photo = state.step === 4 && !("step" in patch) && document.querySelector(`figure[data-photo="${photoIndex}"]`)?.getBoundingClientRect();
      const cake = patch.out && document.querySelector(".cake");
      const oldTop = cake && cake.getBoundingClientRect().top;
      state = { ...state, ...patch };
      save("birthday-v1", state);
      if (patch.opened) return loadLetter();
      show("step" in patch || "question" in patch || "large" in patch);
      if (photo) focusPhoto(photo, photoIndex);
      if (cake) {
        const gift = document.querySelector(".cake");
        const offset = oldTop - gift.getBoundingClientRect().top;
        for (const el of [gift, document.querySelector("h1")]) {
          el.animate([{ translate: `0 ${offset}px` }, { translate: "0 0" }], { duration: 820, easing: "cubic-bezier(.2,.8,.25,1)" });
        }
      }
      if ("step" in patch) volume();
    }
    show(true);
    if (state.step === 5 && state.opened) loadLetter();
    animateSky();
    const toggle = document.querySelector("#sound");
    const slider = document.querySelector("#volume");
    const player = document.querySelector(".player");
    const audio = new Audio();
    audio.loop = true;
    const url = (file) => `${"./public/"}audio/${encodeURIComponent(file)}`;
    let enabled = read("sound") ?? siteConfig_default.music.enabled;
    let activated = false;
    let context, gain;
    slider.value = read("volume") ?? siteConfig_default.music.volume;
    function volume() {
      const level = Number(slider.value) * (state.step >= 7 ? 0.42 : 1);
      if (gain) gain.gain.setTargetAtTime(level, context.currentTime, 0.16);
      else audio.volume = level;
      save("volume", slider.value);
    }
    function status() {
      const on = enabled && activated;
      toggle.setAttribute("aria-label", on ? "Mute music" : "Play music");
      toggle.setAttribute("aria-pressed", String(on));
      player.classList.toggle("playing", on);
    }
    function play2() {
      activated = true;
      player.querySelector("small").textContent = "";
      if (!context && window.AudioContext && location.protocol !== "file:") {
        context = new AudioContext();
        gain = context.createGain();
        context.createMediaElementSource(audio).connect(gain).connect(context.destination);
        audio.volume = 1;
        gain.gain.value = 0;
        volume();
      }
      if (context?.state === "suspended") context.resume().catch((error) => console.warn("Audio suspended", error));
      if (!audio.src) audio.src = url(siteConfig_default.music.track);
      audio.play().catch((error) => {
        if (error.name === "AbortError") return;
        console.warn("Music unavailable", error);
        activated = false;
        player.querySelector("small").textContent = "Music unavailable";
        status();
      });
      status();
    }
    volume();
    status();
    slider.oninput = volume;
    toggle.onclick = () => {
      enabled = !(enabled && activated);
      save("sound", enabled);
      if (enabled) play2();
      else {
        audio.pause();
        status();
      }
    };
    document.addEventListener("click", (e) => {
      const button = e.target.closest("button");
      if (!button || player.contains(button)) return;
      if (button.matches(".primary,.envelope") && !button.closest("dialog")) {
        const rect = button.getBoundingClientRect();
        stardust(rect.left + rect.width / 2, rect.top + rect.height / 2);
      }
      if (!enabled) return;
      if (!activated) play2();
      const effect = new Audio(url(siteConfig_default.music[button.dataset.effect || "click"]));
      effect.volume = Number(slider.value);
      effect.play().catch((error) => console.warn("Sound unavailable", error));
    }, true);
  }

  // public/message.txt
  var message_default = "My Dear Gora,\r\n\r\nHappy Birthday to the most special person in my life.\r\n\r\nI don\u2019t know if I can ever find the perfect words to explain how much you mean to me.\r\n\r\nEvery little moment with you becomes a memory I want to keep forever. Your smile, your laughter, your silly talks and even our little disagreements make my world more beautiful.\r\n\r\nI wish I could give you all the happiness in the world. You deserve love, peace, success and everything your heart dreams of.\r\n\r\nI don\u2019t just want to be there for your special days. I want to be there for the ordinary days too. The random conversations, the long journeys, the little fights, the celebrations and all the moments in between.\r\n\r\nI hope this birthday brings you as much happiness as you bring into my life.\r\n\r\nKeep smiling, keep shining and always remember how special you are to me.\r\n\r\nWith all my love,\r\n\r\nYour favourite person,\r\n\r\nRahul \u2764\uFE0F\r\n";

  // src/preview.jsx
  function element(tag, attrs, ...children) {
    if (typeof tag === "function") return tag(attrs || {});
    const svg = ["svg", "path", "rect", "defs", "linearGradient", "radialGradient", "stop", "ellipse", "circle", "g", "use"].includes(tag);
    const node = svg ? document.createElementNS("http://www.w3.org/2000/svg", tag) : document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k === "key" || v === false) continue;
      if (k === "onClick") node.onclick = v;
      else if (k.startsWith("on")) node.addEventListener(k.slice(2).toLowerCase(), v);
      else if (k === "style") {
        for (const [name2, value] of Object.entries(v)) {
          if (name2.startsWith("--")) node.style.setProperty(name2, value);
          else node.style[name2] = typeof value === "number" ? `${value}px` : value;
        }
      } else node.setAttribute({ className: "class", strokeWidth: "stroke-width", stopColor: "stop-color", stopOpacity: "stop-opacity" }[k] || k, v);
    }
    node.append(...children.flat(Infinity).filter((x) => x != null && typeof x !== "boolean"));
    return node;
  }
  function fragment() {
  }
  var create = (tag, attrs, ...children) => tag === fragment ? children : element(tag, attrs, ...children);
  globalThis.previewElement = create;
  globalThis.previewFragment = fragment;
  Object.assign(siteConfig_default, { offlineLetter: message_default }, globalThis.personalization);
  document.body.prepend(Sky());
  var main = document.querySelector("main");
  var footer = document.querySelector("footer");
  start2((props, enter) => {
    const focus = document.activeElement.getAttribute("aria-label");
    const scene = Story(props);
    const nodes = [scene].flat(Infinity).filter((x) => x != null && typeof x !== "boolean");
    if (!enter && props.state.step === 1) {
      const balloons = nodes.find((node) => node.classList.contains("balloons"));
      main.querySelectorAll(".balloon").forEach((button, i) => {
        button.onclick = balloons.children[i].onclick;
        button.disabled = balloons.children[i].disabled;
      });
      main.querySelector(".count").replaceWith(nodes.find((node) => node.classList.contains("count")));
      main.querySelector(".balloon-note").replaceWith(nodes.find((node) => node.classList.contains("balloon-note")));
      return;
    }
    main.replaceChildren(...nodes);
    if (enter)
      main.animate(
        [{ opacity: 0, transform: "scale(.954)" }, { opacity: 1, transform: "scale(1)" }],
        { duration: 780, easing: "cubic-bezier(.16,1,.3,1)" }
      );
    if (focus) Array.from(main.querySelectorAll("button")).find((b) => b.getAttribute("aria-label") === focus)?.focus({ preventScroll: true });
    footer.replaceChildren(...Array.from({ length: 9 }, (_, i) => element("i", { className: i === props.state.step ? "active" : "" })));
  });
})();
