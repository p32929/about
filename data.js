// The only file to edit. To add an app, see README.md.

const MAKER = {
  name: "Fayaz Bin Salam",
  first: "Fayaz",
  nick: "MegaMind",
  photo: "img/fayaz.webp",
  donate: "https://buymeacoffee.com/p32929",
  coffeePrice: "$5", // the price of one coffee on that page
  allApps: "https://openstore.cc.cd/dev/p32929",
  whatsapp: "https://api.whatsapp.com/send?phone=8801796306262",
  // donates: that page has a donate link on it, so the store version (?store=1) leaves it out.
  contacts: [
    { name: "WhatsApp", url: "https://api.whatsapp.com/send?phone=8801796306262" },
    { name: "Portfolio", url: "https://p32929.github.io", donates: true },
    { name: "GitHub", url: "https://github.com/p32929/", donates: true },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/p32929/" },
    { name: "Facebook", url: "https://www.facebook.com/p32929" },
    { name: "Twitter", url: "https://twitter.com/p32929" },
    { name: "Instagram", url: "https://www.instagram.com/p32929/" },
  ],
};

// Apps with their own About page. The name before the { is what goes after ?app=
// colors: two accents, each [soft colour, same colour dark enough for text on white].
// version, get and source can be left out: the page hides that part.
const APPS = {
  "mega-llm": {
    name: "Mega LLM",
    version: "1.0.10",
    icon: "img/mega-llm.webp",
    line: "A chat app for AI models, using your own API keys",
    free: "Mega LLM is free to use.",
    runs: "Android, iOS, web, macOS, Windows, Linux",
    note: "I made Mega LLM, a chat app for AI models. You bring your own API keys, and it works with Claude, Gemini and any OpenAI-compatible server.",
    colors: [["#98D8C8", "#1F7A66"], ["#FFB6C1", "#B03A5B"]],
  },
  "fay-keyboard": {
    name: "Fay Keyboard",
    icon: "img/fay-keyboard.webp",
    line: "Bengali phonetic keyboard for Android",
    free: "Fay Keyboard is free to download.",
    runs: "Android 6 or newer",
    note: "I made Fay Keyboard as a Bengali keyboard for myself. My old version was slow and laggy, so I rebuilt it to be fast, good looking and easy to use.",
    get: "https://openstore.cc.cd/app/p32929/fay-keyboard",
    colors: [["#9CC0FF", "#1F55C4"], ["#FFC08A", "#944800"]],
  },
};

// Apps without an About page here: listed only, and they open on OpenStore.
const OTHER_APPS = [
  { name: "Duas", line: "Keep your daily duas in one place", icon: "img/duas.webp", url: "https://openstore.cc.cd/app/p32929/duas" },
  { name: "ByteBroom", line: "Finds what is safe to delete on a Mac", icon: "img/bytebroom.webp", url: "https://openstore.cc.cd/app/p32929/bytebroom" },
  { name: "9Notes", line: "Offline notes in your browser", icon: "img/notes-offline.webp", url: "https://openstore.cc.cd/app/p32929/notes-offline" },
  { name: "Desplash", line: "HD wallpapers for Android", icon: "img/desplash.webp", url: "https://openstore.cc.cd/app/p32929/desplash" },
  { name: "Animal Lover", line: "Animal encyclopedia that works offline", icon: "img/animal-lover.webp", url: "https://openstore.cc.cd/app/p32929/animal-lover" },
];
