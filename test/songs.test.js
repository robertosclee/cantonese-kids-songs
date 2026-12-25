import test from "node:test";
import assert from "node:assert/strict";
import { songs, pair } from "../songs.js";
import { groups } from "../recordings.js";

const linked = groups.flatMap((g) => g.songs);

test("every character has one well-formed jyutping syllable", () => {
  const texts = [...songs.flatMap((s) => [[s.title, s.titleJp], ...s.lines]), ...linked.map(([, title, jp]) => [title, jp])];
  for (const [zh, jp] of texts) {
    for (const [ch, syllable] of pair(zh, jp)) {
      if (syllable !== null) assert.match(syllable, /^[a-z]+[1-6]$/, `${zh}: ${ch}`);
    }
  }
});

test("song ids are unique and every line has English", () => {
  assert.equal(new Set(songs.map((s) => s.id)).size, songs.length);
  for (const song of songs) for (const line of song.lines) assert.ok(line[2]);
});

test("there are 100 songs, each with its own title and recording", () => {
  const videos = [...songs.map((s) => s.video), ...linked.map(([video]) => video)];
  const titles = [...songs.map((s) => s.title), ...linked.map(([, title]) => title)];
  assert.equal(new Set(videos).size, 100);
  assert.equal(new Set(titles).size, 100);
  for (const video of videos) assert.match(video, /^[\w-]{11}$/);
  for (const [, title, , english] of linked) assert.ok(title && english);
});
