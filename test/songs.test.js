import test from "node:test";
import assert from "node:assert/strict";
import { songs, pair } from "../songs.js";

test("every character has one well-formed jyutping syllable", () => {
  for (const song of songs) {
    for (const [zh, jp] of [[song.title, song.titleJp], ...song.lines]) {
      for (const [ch, syllable] of pair(zh, jp)) {
        if (syllable !== null) assert.match(syllable, /^[a-z]+[1-6]$/, `${zh}: ${ch}`);
      }
    }
  }
});

test("song ids are unique and every line has English", () => {
  assert.equal(new Set(songs.map((s) => s.id)).size, songs.length);
  for (const song of songs) for (const line of song.lines) assert.ok(line[2]);
});
