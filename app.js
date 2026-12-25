import { songs, pair, videoUrl } from "./songs.js";
import { groups } from "./recordings.js";

const app = document.getElementById("app");
const synth = window.speechSynthesis;
const show = { jp: true, en: true };
let query = "";
let run = 0; // Bumped to cancel whatever is being read aloud.

function el(tag, props = {}, ...children) {
  const { lang, style, ...rest } = props;
  const node = Object.assign(document.createElement(tag), rest);
  if (lang) node.lang = lang;
  if (style) node.style.setProperty("--song", style);
  node.append(...children);
  return node;
}

// Android reports locales with underscores. A Mandarin voice would teach the wrong sounds, so never fall back to one.
const cantoneseVoice = () => synth?.getVoices().find((v) => /^(yue|zh[-_]HK)/i.test(v.lang));

function stopReading() {
  run++;
  synth?.cancel();
  document.querySelectorAll(".speaking").forEach((n) => n.classList.remove("speaking"));
  const play = document.querySelector(".play");
  if (play) play.textContent = "▶ Read aloud";
}

function speak(text, voice) {
  return new Promise((resolve) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = voice;
    utterance.lang = voice.lang.replace("_", "-");
    utterance.rate = 0.75;
    utterance.onend = utterance.onerror = resolve;
    synth.speak(utterance);
  });
}

async function read(song, buttons, indexes, status) {
  stopReading();
  const voice = cantoneseVoice();
  if (!voice) {
    status.textContent = "This device has no Cantonese voice. On Android, add Chinese (Hong Kong) in the text-to-speech settings.";
    return;
  }
  status.textContent = "";
  const mine = run;
  document.querySelector(".play").textContent = "■ Stop";
  for (const i of indexes) {
    buttons[i].classList.add("speaking");
    buttons[i].scrollIntoView({ block: "nearest" });
    await speak(song.lines[i][0], voice);
    if (mine !== run) return;
    buttons[i].classList.remove("speaking");
  }
  stopReading();
}

// Lets "jyut gwong" match "jyut6 gwong1 gwong1", so nobody has to type tone numbers.
const searchable = (...parts) => parts.join(" ").toLowerCase().replace(/([a-z])[1-6]\b/g, "$1");

function card({ title, jp, en, icon, color, href, action }) {
  const link = el("a", { href, style: color },
    el("span", { className: "icon", ariaHidden: "true" }, icon),
    el("span", { className: "name" }, el("strong", { lang: "zh-HK" }, title), ...(jp ? [el("small", { lang: "yue-Latn" }, jp)] : []), en),
    el("span", { className: "action" }, action));
  if (href.startsWith("https:")) Object.assign(link, { target: "_blank", rel: "noopener" });
  const item = el("li", {}, link);
  item.dataset.search = searchable(title, jp, en);
  return item;
}

function renderList() {
  document.title = "Cantonese children's songs";
  const sections = [
    { name: "Sing along with the words", cards: songs.map((s) => card({ ...s, jp: s.titleJp, en: s.titleEn, href: `#${s.id}`, action: "Words" })) },
    ...groups.map((g) => ({
      name: g.name,
      cards: g.songs.map(([video, title, jp, en]) => card({ title, jp, en, icon: g.icon, color: g.color, href: videoUrl(video), action: "YouTube ↗" })),
    })),
  ].map(({ name, cards }) => ({ cards, node: el("section", {}, el("h2", {}, name), el("ul", { className: "songs" }, ...cards)) }));

  const count = el("p", { className: "status", role: "status" });
  const search = el("input", { type: "search", value: query, placeholder: "Search 月光, gwong or moon", ariaLabel: "Search songs" });
  const filter = () => {
    query = search.value;
    const wanted = searchable(query.trim());
    let found = 0;
    for (const { cards, node } of sections) {
      for (const item of cards) item.hidden = !item.dataset.search.includes(wanted);
      const visible = cards.filter((item) => !item.hidden).length;
      node.hidden = visible === 0;
      found += visible;
    }
    count.textContent = !wanted ? "" : found === 0 ? "No songs match. Try fewer letters." : `${found} ${found === 1 ? "song" : "songs"}`;
  };
  search.oninput = filter;

  app.replaceChildren(
    el("h1", {}, "Cantonese children's songs"),
    el("p", { className: "intro" }, `${songs.length + groups.flatMap((g) => g.songs).length} songs. The first ten have full words here, and the rest open a recording on YouTube.`),
    search, count, ...sections.map((s) => s.node),
  );
  filter();
}

function renderSong(song) {
  document.title = `${song.title} · ${song.titleEn}`;
  const status = el("p", { className: "status", role: "status" });
  const buttons = song.lines.map(([zh, jp, en], i) => {
    // Punctuation joins the character before it, so a wrapped row never starts with a comma.
    // The mark that ends a line is left out, as the line break already shows it.
    const chars = [];
    for (const [ch, syllable] of pair(zh.replace(/\p{P}$/u, ""), jp)) {
      if (syllable) chars.push(el("span", { className: "group" }, el("span", { className: "char" }, el("span", { className: "jp", lang: "yue-Latn" }, syllable), ch)));
      else chars.at(-1).append(ch);
    }
    const button = el("button", { type: "button" },
      el("span", { className: "zh", lang: "zh-HK" }, ...chars), el("span", { className: "en" }, en));
    button.onclick = () => read(song, buttons, [i], status);
    return button;
  });
  const lyrics = el("ol", { className: "lyrics" }, ...buttons.map((b) => el("li", {}, b)));

  const play = el("button", { type: "button", className: "play" }, "▶ Read aloud");
  play.onclick = () => (document.querySelector(".speaking") ? stopReading() : read(song, buttons, song.lines.keys(), status));

  const toggle = (key, label) => {
    const button = el("button", { type: "button" }, label);
    const apply = () => {
      button.ariaPressed = String(show[key]);
      lyrics.classList.toggle(`hide-${key}`, !show[key]);
    };
    button.onclick = () => { show[key] = !show[key]; apply(); };
    apply();
    return button;
  };

  app.replaceChildren(
    el("a", { className: "back", href: "#" }, "← All songs"),
    el("article", { style: song.color },
      el("header", { className: "song-head" },
        el("h1", { lang: "zh-HK" }, song.title), el("p", {}, song.titleJp), el("p", {}, song.titleEn)),
      el("div", { className: "controls" },
        el("a", { className: "watch", href: videoUrl(song.video), target: "_blank", rel: "noopener" }, "Hear it sung ↗"), play, toggle("jp", "Jyutping"), toggle("en", "English")),
      status,
      el("p", { className: "intro" }, `${song.about} Tap a line to hear it spoken. The recording's words may differ a little.`),
      lyrics),
  );
}

function route() {
  stopReading();
  const song = songs.find((s) => s.id === location.hash.slice(1));
  song ? renderSong(song) : renderList();
  scrollTo(0, 0);
}

synth?.getVoices(); // Starts loading the voice list, which some browsers do lazily.
addEventListener("hashchange", route);
addEventListener("pagehide", stopReading);
route();
