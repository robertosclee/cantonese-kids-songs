// Songs with full words. `video` is a YouTube id. Songs that only link to a recording are in recordings.js.
// Each line pairs Chinese text with one jyutping syllable per Chinese character.
// `npm test` checks that the counts match.
export const songs = [
  {
    id: "moonlight", video: "mzltHYeSlEs", icon: "🌙", color: "#3d4f9f", title: "月光光", titleJp: "jyut6 gwong1 gwong1", titleEn: "Moonlight",
    about: "A bedtime lullaby from farming life.",
    lines: [
      ["月光光，照地堂；", "jyut6 gwong1 gwong1 ziu3 dei6 tong4", "Moonlight shines on the courtyard."],
      ["蝦仔你乖乖瞓落床。", "haa1 zai2 nei5 gwaai1 gwaai1 fan3 lok6 cong4", "Little one, be good and lie down to sleep."],
      ["聽朝阿媽要趕插秧咯，", "ting1 ziu1 aa3 maa1 jiu3 gon2 caap3 joeng1 lo3", "Tomorrow morning Mum must hurry to plant the rice."],
      ["阿爺睇牛要上山崗。", "aa3 je4 tai2 ngau4 jiu3 soeng5 saan1 gong1", "Grandpa must go up the hill to mind the cattle."],
      ["蝦仔你快高長大咯，", "haa1 zai2 nei5 faai3 gou1 zoeng2 daai6 lo3", "Little one, grow up big and tall,"],
      ["幫手阿爺去睇牛羊。", "bong1 sau2 aa3 je4 heoi3 tai2 ngau4 joeng4", "and help Grandpa mind the cattle and sheep."],
    ],
  },
  {
    id: "heavy-rain", video: "ZcsiPU_mP0Y", icon: "☔", color: "#1f6f8b", title: "落雨大", titleJp: "lok6 jyu5 daai6", titleEn: "Heavy rain",
    about: "A rainy-day rhyme from old Guangzhou.",
    lines: [
      ["落雨大，水浸街，", "lok6 jyu5 daai6 seoi2 zam3 gaai1", "Heavy rain is falling, water floods the street."],
      ["阿哥擔柴上街賣，", "aa3 go1 daam1 caai4 soeng5 gaai1 maai6", "Big brother carries firewood out to sell."],
      ["阿嫂出街着花鞋。", "aa3 sou2 ceot1 gaai1 zoek3 faa1 haai4", "His wife goes out in flowery shoes."],
      ["花鞋花襪花腰帶，", "faa1 haai4 faa1 mat6 faa1 jiu1 daai3", "Flowery shoes, flowery socks, a flowery belt,"],
      ["珍珠蝴蝶兩邊排。", "zan1 zyu1 wu4 dip6 loeng5 bin1 paai4", "with pearl butterflies lined up on both sides."],
    ],
  },
  {
    id: "little-bird", video: "p4aFX4AO4fE", icon: "🐦", color: "#b5482f", title: "有隻雀仔跌落水", titleJp: "jau5 zek3 zoek3 zai2 dit3 lok6 seoi2", titleEn: "A little bird fell in the water",
    about: "Sung to the tune of London Bridge Is Falling Down.",
    lines: [
      ["有隻雀仔跌落水，", "jau5 zek3 zoek3 zai2 dit3 lok6 seoi2", "A little bird fell in the water,"],
      ["跌落水，跌落水，", "dit3 lok6 seoi2 dit3 lok6 seoi2", "fell in the water, fell in the water."],
      ["有隻雀仔跌落水，", "jau5 zek3 zoek3 zai2 dit3 lok6 seoi2", "A little bird fell in the water"],
      ["被水沖去。", "bei6 seoi2 cung1 heoi3", "and was washed away."],
    ],
  },
  {
    id: "round-and-round", video: "40AJUf8E-Fk", icon: "🌀", color: "#8a5a00", title: "氹氹轉", titleJp: "tam4 tam4 zyun3", titleEn: "Round and round",
    about: "Hold hands and spin in a circle.",
    lines: [
      ["氹氹轉，菊花園，", "tam4 tam4 zyun3 guk1 faa1 jyun4", "Round and round the chrysanthemum garden."],
      ["炒米餅，糯米糰，", "caau2 mai5 beng2 no6 mai5 tyun4", "Toasted rice cakes, sticky rice balls."],
      ["阿媽叫我睇龍船，", "aa3 maa1 giu3 ngo5 tai2 lung4 syun4", "Mum tells me to watch the dragon boats."],
      ["我唔睇，睇雞仔，", "ngo5 m4 tai2 tai2 gai1 zai2", "I won't! I'll watch the chicks instead."],
      ["雞仔大，拎去賣。", "gai1 zai2 daai6 ling1 heoi3 maai6", "When the chicks are big, off to market they go."],
    ],
  },
  {
    id: "touch-the-bugs", video: "8_aO8OUdJAY", icon: "🐛", color: "#3f7a34", title: "點蟲蟲", titleJp: "dim2 cung4 cung4", titleEn: "Touch the bugs",
    about: "Tap baby's index fingers together, then let them fly apart.",
    lines: [
      ["點蟲蟲，蟲蟲飛，", "dim2 cung4 cung4 cung4 cung4 fei1", "Touch the bugs, the bugs fly away,"],
      ["飛到荔枝基。", "fei1 dou3 lai6 zi1 gei1", "all the way to the lychee grove."],
      ["荔枝熟，摘滿屋，", "lai6 zi1 suk6 zaak6 mun5 uk1", "The lychees are ripe, pick a houseful!"],
      ["屋滿紅，伴住個細蚊公。", "uk1 mun5 hung4 bun6 zyu6 go3 sai3 man1 gung1", "The house is full of red, all around the little child."],
    ],
  },
  {
    id: "sitting-in-a-row", video: "JG8iVvceaS0", icon: "🥟", color: "#a13d63", title: "排排坐", titleJp: "paai4 paai4 co5", titleEn: "Sitting in a row",
    about: "The animals do the chores while everyone sits down to eat.",
    lines: [
      ["排排坐，食粉果，", "paai4 paai4 co5 sik6 fan2 gwo2", "Sitting in a row, eating dumplings."],
      ["豬拉柴，狗透火，", "zyu1 laai1 caai4 gau2 tau3 fo2", "Pig hauls the firewood, Dog lights the fire,"],
      ["貓兒擔凳姑婆坐。", "maau1 ji1 daam1 dang3 gu1 po4 co5", "and Cat brings a stool for Great-Aunt to sit on."],
    ],
  },
  {
    id: "little-rooster", video: "SKaazLZinRc", icon: "🐓", color: "#a8401c", title: "雞公仔", titleJp: "gai1 gung1 zai2", titleEn: "Little rooster",
    about: "An old rhyme about a new bride's hard life. This is the opening.",
    lines: [
      ["雞公仔，尾彎彎，", "gai1 gung1 zai2 mei5 waan1 waan1", "Little rooster with a curved tail."],
      ["做人新抱甚艱難。", "zou6 jan4 sam1 pou5 sam6 gaan1 naan4", "Being a daughter-in-law is very hard."],
      ["早早起身都話晏，", "zou2 zou2 hei2 san1 dou1 waa6 aan3", "However early I rise, they say it's late."],
      ["眼淚唔乾入下間。", "ngaan5 leoi6 m4 gon1 jap6 haa6 gaan1", "With tears not yet dry, I go into the kitchen."],
    ],
  },
  {
    id: "whose-rooster", video: "ipS9sKKwYxo", icon: "🥚", color: "#6a4a9c", title: "何家公雞何家猜", titleJp: "ho4 gaa1 gung1 gai1 ho4 gaa1 caai1", titleEn: "Whose rooster? Guess!",
    about: "A guessing game. This is the opening; the animals that follow change from version to version.",
    lines: [
      ["何家公雞何家猜，", "ho4 gaa1 gung1 gai1 ho4 gaa1 caai1", "Whose rooster is it? Whose turn to guess?"],
      ["何家母雞喔喔喔。", "ho4 gaa1 mou5 gai1 o1 o1 o1", "Whose hen goes cluck, cluck, cluck?"],
    ],
  },
  {
    id: "mosquito-net", video: "Cu_eINPm7Tk", icon: "🦟", color: "#28707a", title: "打開蚊帳", titleJp: "daa2 hoi1 man1 zoeng3", titleEn: "Open the mosquito net",
    about: "Fits the tune of Frère Jacques. Wave a pretend fan!",
    lines: [
      ["打開蚊帳，打開蚊帳，", "daa2 hoi1 man1 zoeng3 daa2 hoi1 man1 zoeng3", "Open the mosquito net, open the mosquito net."],
      ["有隻蚊，有隻蚊。", "jau5 zek3 man1 jau5 zek3 man1", "There's a mosquito, there's a mosquito!"],
      ["快啲攞把扇嚟，快啲攞把扇嚟，", "faai3 di1 lo2 baa2 sin3 lai4 faai3 di1 lo2 baa2 sin3 lai4", "Quick, bring a fan! Quick, bring a fan!"],
      ["撥走佢，撥走佢。", "put3 zau2 keoi5 put3 zau2 keoi5", "Shoo it away, shoo it away."],
    ],
  },
  {
    id: "little-star", video: "hNFdtxacNek", icon: "⭐", color: "#2f5597", title: "小星星", titleJp: "siu2 sing1 sing1", titleEn: "Twinkle, twinkle, little star",
    about: "Sung to the tune you already know. Cantonese wordings vary.",
    lines: [
      ["一閃一閃小星星，", "jat1 sim2 jat1 sim2 siu2 sing1 sing1", "Twinkle, twinkle, little star,"],
      ["一顆一顆亮晶晶。", "jat1 fo2 jat1 fo2 loeng6 zing1 zing1", "each and every one shining bright."],
      ["高高掛在天空上，", "gou1 gou1 gwaa3 zoi6 tin1 hung1 soeng6", "Hanging high up in the sky,"],
      ["好似鑽石放光明。", "hou2 ci5 zyun3 sek6 fong3 gwong1 ming4", "glowing like diamonds."],
    ],
  },
];

const isHan = (ch) => /\p{Script=Han}/u.test(ch);

// Splits a line into [character, syllable] pairs; punctuation gets a null syllable.
export function pair(text, jyutping) {
  const syllables = jyutping ? jyutping.split(" ") : [];
  let i = 0;
  const pairs = [...text].map((ch) => [ch, isHan(ch) ? syllables[i++] : null]);
  if (i !== syllables.length) throw new Error(`${text}: ${i} characters, ${syllables.length} syllables`);
  return pairs;
}

export const videoUrl = (id) => `https://www.youtube.com/watch?v=${id}`;
