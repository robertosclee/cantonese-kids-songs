import { songs, pair } from "./songs.js";

const app = document.getElementById("app");
const synth = window.speechSynthesis;
const show = { jp: true, en: true };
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

function renderList() {
  document.title = "Cantonese children's songs";
  app.replaceChildren(
    el("h1", {}, "Cantonese children's songs"),
    el("p", { className: "intro" }, "Pick a song to see the words, how to say them, and what they mean."),
    el("ul", { className: "songs" }, ...songs.map((s) =>
      el("li", {}, el("a", { href: `#${s.id}`, style: s.color },
        el("span", { className: "icon", ariaHidden: "true" }, s.icon),
        el("span", {}, el("strong", { lang: "zh-HK" }, s.title), s.titleEn))))),
  );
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
      el("div", { className: "controls" }, play, toggle("jp", "Jyutping"), toggle("en", "English")),
      status,
      el("p", { className: "intro" }, `${song.about} Tap a line to hear it.`),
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
