"use strict";

const settings = {
  passcode: "0509",
  question: "Who is Yves?"
};

const apps = ["Files", "Notes", "Photos", "Messages", "Weather", "Calendar", "ChatGPT", "Settings", "WeChat", "Instagram", "Music", "Games", "Camera", "Clock", "Maps", "Mail", "Phone", "Safari"].map((name, index) => ({ name, restricted: index > 6 }));
const keypadLetters = ["", "", "ABC", "DEF", "GHI", "JKL", "MNO", "PQRS", "TUV", "WXYZ"];
const active = apps.slice(0, 6).map(app => app.name);
const projects = [
  { filename: "project-07.html", title: "Park at Night", assignment: 1 },
  { filename: "project-06.html", title: "Face Generator", assignment: 2 },
  { filename: "project-05.html", title: "Experimental Clock", assignment: 3 },
  { filename: "project-04.html", title: "Exquisite Corpse", assignment: 4 },
  { filename: "project-03.html", title: "What I Carry", assignment: 5 },
  { filename: "project-02.html", title: "Crying with a Smile", assignment: 6 },
  { filename: "project-01.html", title: "No Room for Error", assignment: 7 }
];
const albums = ["Dog", "Cat", "Project Documentation", "Recents"];
const events = { 3: "Class · fictional event", 5: "CC Lab final due · fictional event",
  11: "Meet a friend · fictional event", 17: "Exhibition visit · fictional event" };
const conversations = {
  "Molly": [
    {
      "date": "Nov 28, 10:48 PM"
    },
    {
      "outgoing": true,
      "text": "do you ever feel like you like someone more when you're not actually around them"
    },
    {
      "outgoing": false,
      "text": "YES the version in your head is dangerous lol"
    },
    {
      "outgoing": true,
      "text": "exactlyyyy (ToT)"
    },
    {
      "outgoing": false,
      "text": "girl don't fall in love with a hypothetical man"
    },
    {
      "outgoing": true,
      "text": "STOP HAHAHA"
    },
    {
      "outgoing": true,
      "text": "why is this so accurate"
    },
    {
      "date": "Dec 1, 1:36 AM"
    },
    {
      "outgoing": false,
      "text": "why are you still awake"
    },
    {
      "outgoing": true,
      "text": "i said i'd sleep at 12 and somehow it's almost 2"
    },
    {
      "outgoing": false,
      "text": "put your phone down 😭"
    },
    {
      "outgoing": true,
      "text": "ok goodnight for real this time (￣▽￣)"
    },
    {
      "outgoing": false,
      "text": "goodnighttt go sleep"
    },
    {
      "date": "Dec 4, 9:17 PM"
    },
    {
      "outgoing": true,
      "text": "look at the way my cat sleeps"
    },
    {
      "outgoing": false,
      "text": "i need to see this immediately"
    },
    {
      "outgoing": true,
      "text": "literally owns the whole bed and leaves me a tiny corner"
    },
    {
      "outgoing": false,
      "text": "that's her bed you're just a guest"
    },
    {
      "outgoing": true,
      "text": "fair enough (≧▽≦)"
    },
    {
      "outgoing": false,
      "text": "hahaha give her a kiss for me"
    }
  ],
  "Janet": [
    {
      "date": "Nov 27, 3:12 PM"
    },
    {
      "outgoing": true,
      "text": "heyy do you remember what we're supposed to bring for lab"
    },
    {
      "outgoing": false,
      "text": "i think the sketch and our notes"
    },
    {
      "outgoing": true,
      "text": "thank youuu i completely forgot (ToT)"
    },
    {
      "outgoing": false,
      "text": "same i had to check canvas like three times"
    },
    {
      "date": "Dec 2, 12:22 PM"
    },
    {
      "outgoing": false,
      "text": "have you eaten yet"
    },
    {
      "outgoing": true,
      "text": "nooo i'm dying"
    },
    {
      "outgoing": true,
      "text": "wanna get something before class"
    },
    {
      "outgoing": false,
      "text": "yes let's meet downstairs"
    },
    {
      "outgoing": true,
      "text": "on my way (≧▽≦)"
    },
    {
      "date": "Dec 4, 6:36 PM"
    },
    {
      "outgoing": true,
      "text": "are we uploading the website link for the final or the whole folder"
    },
    {
      "outgoing": false,
      "text": "pretty sure just the link but let's check the assignment"
    },
    {
      "outgoing": true,
      "text": "okok!! still have like three things to fix"
    },
    {
      "outgoing": false,
      "text": "send it to me when it's done i wanna see"
    },
    {
      "outgoing": true,
      "text": "i willll (˶ᵔ ᵕ ᵔ˶)"
    }
  ],
  "Cynthia": [
    {
      "date": "Nov 26, 4:10 PM"
    },
    {
      "outgoing": true,
      "text": "omg i was trying to fit your character's legs onto mine"
    },
    {
      "outgoing": false,
      "text": "HAHAHA did it work"
    },
    {
      "outgoing": true,
      "text": "after changing the numbers like 20 times yes"
    },
    {
      "outgoing": true,
      "text": "the green legs are so cute with the pink sweater (≧▽≦)"
    },
    {
      "outgoing": false,
      "text": "i need to see this"
    },
    {
      "date": "Dec 1, 11:43 AM"
    },
    {
      "outgoing": false,
      "text": "what time is class today again"
    },
    {
      "outgoing": true,
      "text": "4 i think! let me check"
    },
    {
      "outgoing": true,
      "text": "wanna get lunch before"
    },
    {
      "outgoing": false,
      "text": "yess where"
    },
    {
      "outgoing": true,
      "text": "somewhere near school? i'm not picky today (˘▽˘)"
    },
    {
      "outgoing": false,
      "text": "sounds good"
    },
    {
      "date": "Dec 4, 7:06 PM"
    },
    {
      "outgoing": true,
      "text": "did you finish the reflection"
    },
    {
      "outgoing": false,
      "text": "not yet i'm still writing mine"
    },
    {
      "outgoing": true,
      "text": "same (ToT)"
    },
    {
      "outgoing": false,
      "text": "we should just finish it together tomorrow"
    },
    {
      "outgoing": true,
      "text": "yes pleaseee and food after"
    },
    {
      "outgoing": false,
      "text": "deal"
    }
  ],
  "Mom": [
    {
      "date": "Nov 28, 7:52 AM"
    },
    {
      "outgoing": false,
      "text": "醒了没？"
    },
    {
      "outgoing": true,
      "text": "醒啦，还躺着哈哈哈"
    },
    {
      "outgoing": false,
      "text": "起来吃点东西再出门"
    },
    {
      "outgoing": true,
      "text": "好啦妈 (づ￣ ³￣)づ"
    },
    {
      "date": "Dec 1, 8:20 PM"
    },
    {
      "outgoing": true,
      "text": "妈今天给你看看我做的东西"
    },
    {
      "outgoing": false,
      "text": "做完了？"
    },
    {
      "outgoing": true,
      "text": "还没！但是快了"
    },
    {
      "outgoing": false,
      "text": "慢慢做，别一直熬夜"
    },
    {
      "outgoing": true,
      "text": "知道啦 (ToT)"
    },
    {
      "date": "Dec 4, 9:10 AM"
    },
    {
      "outgoing": false,
      "text": "今天上课吗？"
    },
    {
      "outgoing": true,
      "text": "上呀，下午还有课"
    },
    {
      "outgoing": false,
      "text": "吃饭了没？别光顾着做作业"
    },
    {
      "outgoing": true,
      "text": "吃啦，放心放心"
    },
    {
      "outgoing": false,
      "text": "那你晚上早点睡，别太晚"
    },
    {
      "outgoing": true,
      "text": "好哦妈妈 ( ˘ ³˘)♡"
    }
  ],
  "Dad": [
    {
      "date": "Nov 29, 10:18 AM"
    },
    {
      "outgoing": false,
      "text": "最近忙不忙？"
    },
    {
      "outgoing": true,
      "text": "有点忙，快到期末了"
    },
    {
      "outgoing": false,
      "text": "那你先忙你的，有空再聊"
    },
    {
      "outgoing": true,
      "text": "好哒 (｀・ω・´)"
    },
    {
      "date": "Dec 2, 6:25 PM"
    },
    {
      "outgoing": true,
      "text": "爸我把作品网站做出来了"
    },
    {
      "outgoing": false,
      "text": "可以发给我看看吗"
    },
    {
      "outgoing": true,
      "text": "还在改，等全部弄好再发你"
    },
    {
      "outgoing": false,
      "text": "好，不急"
    },
    {
      "date": "Dec 4, 8:44 PM"
    },
    {
      "outgoing": false,
      "text": "最近作业都做完了吗？"
    },
    {
      "outgoing": true,
      "text": "差不多啦，最后一个project快弄完了"
    },
    {
      "outgoing": false,
      "text": "那就好，慢慢做，别太着急"
    },
    {
      "outgoing": true,
      "text": "嗯嗯！到时候发你看看"
    },
    {
      "outgoing": false,
      "text": "好，等你发"
    }
  ],
  "Amy": [
    {
      "date": "Nov 27, 10:15 PM"
    },
    {
      "outgoing": false,
      "text": "what's your ideal date actually"
    },
    {
      "outgoing": true,
      "text": "honestly just eating good food and walking around at night"
    },
    {
      "outgoing": false,
      "text": "that's so you lol"
    },
    {
      "outgoing": true,
      "text": "and maybe a bookstore!! (≧▽≦)"
    },
    {
      "outgoing": false,
      "text": "ok valid"
    },
    {
      "date": "Nov 30, 11:32 PM"
    },
    {
      "outgoing": true,
      "text": "my sleeping schedule is actually so bad rn"
    },
    {
      "outgoing": false,
      "text": "same i took a nap at 6 and ruined everything"
    },
    {
      "outgoing": true,
      "text": "we need to become normal people (ToT)"
    },
    {
      "outgoing": false,
      "text": "starting tomorrow"
    },
    {
      "outgoing": true,
      "text": "that's what we said yesterday lmao"
    },
    {
      "date": "Dec 3, 5:24 PM"
    },
    {
      "outgoing": true,
      "text": "do you ever look at your pet and wanna cry bc they're so cute"
    },
    {
      "outgoing": false,
      "text": "literally every single day"
    },
    {
      "outgoing": true,
      "text": "she looked at me and i was like ok you can have everything i own"
    },
    {
      "outgoing": false,
      "text": "the way they don't even pay rent"
    },
    {
      "outgoing": true,
      "text": "and still judge us (ಥ﹏ಥ)"
    },
    {
      "date": "Dec 4, 8:05 PM"
    },
    {
      "outgoing": false,
      "text": "are you watching anything good lately"
    },
    {
      "outgoing": true,
      "text": "i keep starting things and falling asleep halfway"
    },
    {
      "outgoing": false,
      "text": "we should do a movie night"
    },
    {
      "outgoing": true,
      "text": "YES with snacks and blankets"
    },
    {
      "outgoing": false,
      "text": "and the cats obviously"
    },
    {
      "outgoing": true,
      "text": "perfecttt (˶ᵔ ᵕ ᵔ˶)"
    }
  ]
};

const view = document.querySelector("#view");
const screen = document.querySelector("#screen");
const phoneStage = document.querySelector(".phone-stage");
const homeButton = document.querySelector("#home-button");
const status = document.querySelector(".status");
const island = document.querySelector(".island");
const visited = new Set();
let messages = [];
let stage = "off";
let digits = "";
let unlocked = false;
let start = null;

function readSession(key, fallback) {
  try { return JSON.parse(sessionStorage.getItem("yves-phone:" + key)) ?? fallback; }
  catch { return fallback; }
}

function saveSession(key, value) {
  try { sessionStorage.setItem("yves-phone:" + key, JSON.stringify(value)); }
  catch { /* In-memory state still works if browser storage is blocked. */ }
}

const savedVisits = readSession("visited", []);
if (Array.isArray(savedVisits)) active.filter(app => savedVisits.includes(app)).forEach(app => visited.add(app));
const savedMessages = readSession("messages", []);
if (Array.isArray(savedMessages)) messages = savedMessages.filter(message => typeof message === "string");
unlocked = readSession("unlocked", false) === true;

function show(next, markup, focus = "h2") {
  stage = next;
  screen.classList.add("dark");
  status.hidden = island.hidden = next === "off";
  homeButton.hidden = next !== "app";
  screen.classList.toggle("home-active", next === "home");
  view.innerHTML = markup;
  const target = view.querySelector(focus);
  if (target) {
    if (target.tagName === "H2") target.tabIndex = -1;
    target.focus({ preventScroll: true });
  }
}

function off() {
  show("off", '<button class="wake" data-action="wake"><span>Tap to wake</span></button>', ".wake");
}

function lock() {
  digits = "";
  show("lock", `<section class="lock wallpaper" aria-label="Lock screen">
    <div class="lock-heading"><p>Friday, December 11</p><div class="time" aria-label="9:41" dir="ltr">٩:٤١</div></div>
    <div class="lock-clue birthday-reminder"><div class="lock-clue-heading"><span>REMINDER</span><span>MAY 9</span></div><div class="birthday-details"><strong>My birthday</strong><span>0509</span></div></div>
    <button class="unlock" data-action="passcode"><span>Swipe up to unlock</span></button>
  </section>`, ".unlock");
}

function passcode() {
  digits = "";
  show("pad", `<section class="pad wallpaper"><h2>Enter Passcode</h2>
    <p class="dots" aria-hidden="true">○○○○</p><p class="feedback" role="status">Hint: remember the birthday.</p>
    <div class="keypad">${"1234567890".split("").map(digit => '<button type="button" data-digit="' + digit + '" aria-label="' + digit + '">' + digit + (keypadLetters[Number(digit)] ? '<small aria-hidden="true">' + keypadLetters[Number(digit)] + '</small>' : '') + '</button>').join("")}</div>
    <div class="pad-actions"><button class="text-button" data-action="lock">Cancel</button><button class="text-button" data-action="erase">Delete</button></div>
  </section>`);
}

function updateDigits() {
  view.querySelector(".dots").textContent = "●".repeat(digits.length) + "○".repeat(4 - digits.length);
  view.querySelector(".feedback").textContent = digits.length + " of 4 digits entered.";
}

function enterDigit(digit) {
  digits += digit;
  if (digits.length < 4) { updateDigits(); return; }
  if (digits === settings.passcode) {
    unlocked = true;
    visited.clear();
    saveSession("visited", []);
    saveSession("unlocked", true);
    if (location.hash === "#about") navigateFromHash();
    else home();
    return;
  }
  digits = "";
  updateDigits();
  view.querySelector(".feedback").textContent = "Incorrect passcode. Try again.";
}

const artwork = {
  Files: '<path fill="#208af1" d="M8 16a3 3 0 0 1 3-3h8l4 4h14a3 3 0 0 1 3 3v13H8z"/><rect x="8" y="19" width="32" height="16" rx="3" fill="#59bcff"/>',
  Notes: '<path stroke="#a7a4a1" stroke-width="1.3" d="M10 22h28M10 28h28M10 34h28"/><path stroke="#e1ba54" stroke-dasharray="1 2" d="M5 16h38"/>',
  Photos: Array.from({length: 8}, (_, i) => '<ellipse cx="24" cy="15" rx="5.6" ry="9" fill="' + ["#ef654c","#f4a346","#e8cc42","#8cc958","#56bcad","#5c9be6","#9779d1","#e871a0"][i] + '" opacity=".83" transform="rotate(' + i * 45 + ' 24 24)"/>').join(""),
  Messages: '<path fill="white" d="M24 10c-9.2 0-16 5.7-16 13 0 4.8 3 8.4 7 10.5l-1.8 5.2 6.7-3.8c1.3.2 2.7.3 4.1.3 9.2 0 16-5.4 16-12.2S33.2 10 24 10Z"/>',
  Weather: '<circle cx="30" cy="19" r="8" fill="#ffcc54"/><path fill="#fff" d="M14 34a6 6 0 1 1 .4-12 8.5 8.5 0 0 1 16.2.9A5.7 5.7 0 0 1 32 34Z"/>',
  Calendar: '<text x="24" y="14" fill="#d9373b" text-anchor="middle" font-size="9" font-weight="600">SAT</text><text x="24" y="36" fill="#252528" text-anchor="middle" font-size="27">5</text>',
  ChatGPT: '<path fill="none" stroke="#313937" stroke-width="2.2" stroke-linejoin="round" d="M24 7 37 15v17l-13 8-13-8V15Zm0 7 7 4v10l-7 5-7-5V18Zm0 11V7m0 18 13-10m-13 10 13 7m-13-7v15m0-15-13 7m13-7-13-10"/>',
  Settings: '<g fill="none" stroke="#4d535a"><circle cx="24" cy="24" r="15" stroke-width="5" stroke-dasharray="2 2"/><circle cx="24" cy="24" r="12" stroke-width="2.5"/><circle cx="24" cy="24" r="6" stroke-width="2.5"/></g>',
  WeChat: '<path fill="#fff" d="M18 10c-7 0-12 4-12 9 0 3 2 5.5 4.5 7l-1 3.5 4.5-2 4 .5c7 0 12-4 12-9s-5-9-12-9Z"/><path fill="#e4ffe5" stroke="#16a765" d="M30 20c-6 0-11 3.8-11 8.5s5 8.5 11 8.5l3-.4 4 2-1-3c3-1.5 5-4 5-7.1 0-4.7-5-8.5-11-8.5Z"/><path stroke="#24a963" stroke-width="2.5" stroke-linecap="round" d="M14 17h.1m7 0h.1m5 10h.1m6 0h.1"/>',
  Instagram: '<g fill="none" stroke="white" stroke-width="2.7"><rect x="11" y="11" width="26" height="26" rx="7"/><circle cx="24" cy="24" r="6.3"/></g><circle cx="32" cy="16" r="1.8" fill="white"/>',
  Music: '<path fill="white" d="M21 14v17c-3-1-8 .4-8 4 0 4 10 4 10-2V20l11-3v11c-3-1-8 .5-8 4 0 4 10 4 10-2V10z"/>',
  Phone: '<path fill="#fff" d="M10 9c2-2 5-2 7 0l5 6c1 2 1 4-1 5l-3 2c2 4 5 7 9 9l2-3c1-2 3-2 5-1l6 5c2 2 2 5 0 7-4 4-10 3-16 0-8-4-14-10-17-18-2-5-1-9 3-12Z"/>',
  Safari: '<circle cx="24" cy="24" r="19" fill="#2877bb"/><circle cx="24" cy="24" r="15.5" fill="none" stroke="#d9f0ff" stroke-dasharray="1 2.4"/><path fill="#fff" d="M34 13 26 27 13 35l8-14z"/><path fill="#ef7868" d="M34 13 26 27l-5-6z"/>',
  Camera: '<path fill="#30333a" d="M6 15h8l4-5h12l4 5h8v24H6z"/><circle cx="24" cy="26" r="8" fill="none" stroke="#d9dbe0" stroke-width="2"/>',
  Clock: '<circle fill="#f6f4ed" cx="24" cy="24" r="18"/><path stroke="#24272d" stroke-width="2" stroke-linecap="round" d="M24 13v12l7 4"/><circle fill="#d35b48" cx="24" cy="24" r="2"/>',
  Maps: '<path stroke="#f4edce" stroke-width="4" fill="none" d="M4 35 43 13M15 1l19 46"/><path fill="#2e5e86" stroke="white" stroke-width="2" d="m25 12 9 22-9-5-9 5z"/>',
  Mail: '<rect fill="#f8fbff" x="7" y="13" width="34" height="24" rx="3"/><path fill="none" stroke="#377fc0" stroke-width="2" d="m7 15 17 13 17-13"/>',
  Games: '<path fill="white" d="M15 16h18c4 0 7 12 7 15 0 6-6 4-10-2H18c-4 6-10 8-10 2 0-3 3-15 7-15Z"/><path stroke="#555fc6" stroke-width="2" stroke-linecap="round" d="M14 23h7m-3.5-3.5v7M29 23h.1m5 0h.1"/>'
};

function home(returnFocus = "") {
  if (!unlocked) { off(); return; }
  function icon(app, dock = false) {
    const label = dock ? "" : "<span>" + app.name + "</span>";
    const image = '<span class="icon tile-' + app.name.toLowerCase() + '"><svg viewBox="0 0 48 48" aria-hidden="true">' + artwork[app.name] + '</svg></span>';
    return '<button type="button" class="app-icon" data-app="' + app.name + '" aria-label="' + (app.name === "Photos" && dock ? "Album" : app.name) + '">' + image + label + '</button>';
  }
  function tile(name, dock) { return icon(apps.find(app => app.name === name), dock); }
  const grid = ["Calendar", "Files", "Notes", "Settings", "Weather", "ChatGPT", "Games", "Music", "Messages", "Clock", "Maps", "Mail", "WeChat", "Instagram"];
  const dock = ["Phone", "Safari", "Photos", "Camera"];
  show("home", `<section class="home wallpaper" aria-label="Home screen">
    <div class="app-grid">
      <figure class="home-weather"><button class="widget weather-widget" data-app="Weather"><span>New York</span><strong>4°</strong><span class="conditions">☁<br>Cloudy<br>H:6° L:1°</span></button><figcaption>Weather</figcaption></figure>
      ${grid.map(name => tile(name, false)).join("")}

    </div>
    <p class="feedback" role="status"></p>
    <div class="dock" aria-label="Dock">${dock.map(name => tile(name, true)).join("")}</div>
  </section>`, ".app-grid button");
  if (returnFocus) [...view.querySelectorAll(".app-icon[data-app]")].find(button => button.dataset.app === returnFocus)?.focus();
}

function appPage(name, content, back = "", backCollection = "") {
  show("app", `<section class="app" data-current-app="${name}">
    <nav class="app-nav" aria-label="Phone navigation" ${back ? "" : "hidden"}>${back ? '<button ' + (backCollection ? 'data-collection="' + backCollection + '"' : 'data-app="' + name + '"') + '>' + back + '</button>' : ""}</nav>
    <div class="app-content">${content}</div>
  </section>`);
}

const rowLink = (href, title, caption) => `<a class="row" href="${href}"><strong>${title}</strong><span class="caption">${caption}</span></a>`;
const rowButton = (attr, value, title, caption) => `<button class="row" ${attr}="${value}"><strong>${title}</strong><span class="caption">${caption}</span></button>`;

function searchBox(label) {
  return `<label class="app-search"><span aria-hidden="true">⌕</span><input type="search" aria-label="${label}" placeholder="${label}"></label>`;
}

const fileCollections = ["CC Lab", "Core Lab Objects", "2025-2026"];

let filesQuery = "";

function fileSearchMatches(query) {
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const matches = text => words.every(word => text.toLowerCase().includes(word));
  return {
    collections: fileCollections.filter(matches),
    projects: projects.filter(project => matches(project.title + " CC Lab Assignment " + project.assignment + " Assignment " + String(project.assignment).padStart(2, "0")))
  };
}

function updateFileSearch(input) {
  filesQuery = input.value;
  const query = filesQuery.trim();
  const browse = input.closest(".file-browse");
  const folders = browse.querySelector(".file-folder-list");
  const results = browse.querySelector(".file-search-results");
  folders.hidden = Boolean(query);
  results.hidden = !query;
  if (!query) { results.innerHTML = ""; return; }

  const matches = fileSearchMatches(query);
  const folderRows = matches.collections.map(name => fileLocationRow(name)).join("");
  const projectRows = matches.projects.map(project => `<button class="row file-location file-result" data-project="${project.assignment}">
    <span class="location-icon" aria-hidden="true"></span>
    <span><strong>${project.title}</strong><span class="caption">CC Lab · Assignment ${project.assignment}</span></span>
    <span class="location-chevron" aria-hidden="true">›</span>
  </button>`).join("");
  results.innerHTML = `<h3>Search Results</h3>${folderRows || projectRows ? '<div class="rows file-locations">' + folderRows + projectRows + '</div>' : '<p class="file-empty">No results found</p>'}`;
}

function fileLocationRow(name) {
  return `<button class="row file-location" data-collection="${name}">
    <span class="location-icon" aria-hidden="true"></span>
    <strong>${name}</strong><span class="location-chevron" aria-hidden="true">›</span>
  </button>`;
}

function files(collection = "") {
  if (!collection || collection === "Search") {
    const returning = collection === "Search";
    if (!returning) filesQuery = "";
    appPage("Files", `<section class="file-browse">
      <h2>Browse</h2>${searchBox("Search folders and projects")}
      <div class="file-folder-list"><h3>Folders</h3>
      <div class="rows file-locations">${fileCollections.map(fileLocationRow).join("")}</div></div>
      <div class="file-search-results" aria-live="polite" hidden></div>
    </section>`);
    if (returning && filesQuery) {
      const input = view.querySelector(".file-browse input");
      input.value = filesQuery;
      updateFileSearch(input);
    }
    return;
  }

  if (!fileCollections.includes(collection)) return;
  const content = collection === "CC Lab"
    ? `<div class="file-grid" aria-label="CC Lab assignment folders">
      ${projects.map(project => `<button class="file-folder" data-project="${project.assignment}" aria-label="Assignment ${project.assignment}: ${project.title}">
        <span class="file-folder-icon" aria-hidden="true"></span>
        <strong>Assignment ${project.assignment}</strong><span class="caption">${project.title}</span>
      </button>`).join("")}
    </div>`
    : '<p class="file-empty">No files yet</p>';
  appPage("Files", `<h2>${collection}</h2><p class="muted">${collection === "CC Lab" ? "7 folders" : "Empty folder"}</p>${content}`, "‹ Browse");
}

function openProject(assignment) {
  const project = projects.find(item => item.assignment === Number(assignment));
  if (!project) return;
  const fromSearch = Boolean(view.querySelector(".file-browse") && filesQuery.trim());
  appPage("Files", `<div class="file-project"><iframe src="${project.filename}" title="Assignment ${project.assignment}: ${project.title}"></iframe></div>`, fromSearch ? "‹ Browse" : "‹ CC Lab", fromSearch ? "Search" : "CC Lab");
  view.querySelector(".app-nav button")?.focus({preventScroll:true});
}

const noteEntries = [
  {title:"Who is Yves?", date:"December 5, 2026 at 4:45 PM", pinned:true, body:`Ask this question in the last app after visiting all six apps.`},
  {title:"Love", date:"July 4, 2024 at 10:33 PM", pinned:true, body:`Love is a force of acceptance, almost too tender for its own good. Love is the soft belly of a hedgehog, an enormous vessel for suffering, the way out of every pain in life and the only explanation for it. I love you, so I attribute all the fateful suffering in your life to our love. I try to comfort you by turning myself into the greatest villain. As though, without me, your body would never run out of oxygen and your soul would never contract a fatal disease. I let you leave me, step by step, with growing conviction. I let you walk away happy, leaving all the pain with me. This is how I love you.

Devote yourself to me. Attribute it all to me.`},
  {title:"When did it all begin?", date:"September 19, 2026 at 1:12 AM", body:`So when did all of this begin?
Was it when you were going through puberty, when your breasts slowly began to grow, your hair grew longer, your first love was on the horizon, and you owned your first lipstick?
Was the restlessness of your adolescence so desperate for an outlet that it turned into indiscriminate malice and scorn, only to be grafted onto me as though it were the most natural thing in the world? Why did you choose me? Why me?
Did I look weak and easy to bully back then? Was I boring to talk to? Did I think too little of myself?
Wasn't I just standing there, thinking I understood your jokes, when in fact I was being scrutinized, judged, and mocked?
Wasn't I simply trying to fit into a new school, only to be deceived, exploited, and turned into your after-school entertainment?
Didn't I just post a selfie, only for you to nickname me "pouty girl" and accuse me of trying to seduce boys?

Those two years of middle school feel like another lifetime.
Two years, seven hundred and thirty days, one hundred and four weeks, all compressed into a single month of memory. All I remember is standing in the corridor outside the English classroom when you slapped me. All I remember is the way people looked at me as though I were naked. All I remember is how many times you called me a fucking idiot. All I remember is the new students saying my name was infamous, and students from other schools telling me they had heard about me.
Heard what? What had I done? How is it that the bullies hide in corners while the person they bullied becomes notorious?

You have grown up now. You study at universities in Europe or the United States, live in beautiful apartments, and perhaps have had several romantic relationships. You argue with the people you love, cry over breakups, procrastinate because you don't want to meet deadlines, go out for fine dining and post stories, and get annoyed at professors who don't reply to emails on time. Your apartment fire alarms go off all the time. Poor soundproofing keeps you awake. You invite friends over and drink until you're completely wasted. All these things will happen, but you will forget the words you once said to your good friend in middle school. Perhaps you become kind and gentle, unable to bring yourselves to say cruel things to other girls, no longer slut-shame anyone, put your proudest feminist work in your portfolios, and hear about anti-bullying in countless weekly emails and meetings in high school and college.
Perhaps one day someone will speak cruelly to you, describing you in the ugliest words imaginable. You will find it laughable and absurd. You will be speechless. You won't understand how such horrible things could come out of someone's mouth.
But why couldn't they? Hadn't I already tasted that kind of cruelty from you when I was twelve?`},
  {title:"Dali Diary", date:"August 22, 2025 at 11:47 PM", pinned:true, body:`In my life, nothing remains unchanged forever, and nothing is truly fleeting. Just a second before they are forgotten, all things migrate back to me in the form of birds. If the ocean is flowing toward me, what could I possibly use to stop it?

Every day and every night, I feel something dissolving within me. Perhaps it is memory, perhaps tears, perhaps those things I once loved but could never fully possess. The sensation is astonishing. I am lying in bed, yet I can distinctly feel something flowing out of me. I cannot catch it. It simply seeps into the mattress, never to be found again.

Every day I sit by the window looking toward Erhai Lake and the Cangshan Mountains. I don't know why the clouds are unafraid of the mountains, or why the lake can remain so still. Waves are surging in my heart, mountains are collapsing in my head, yet the lake and the mountains before me seem entirely undisturbed. Does the storm inside me not rain into Erhai?

During my days in Dali, I have felt an urgent need to read. But I cannot decide which book to read. It seems that no book could satisfy my longing to find fulfillment in words. That is the charm of Dali. Once you quiet your mind, you feel that whatever you do is fine. Desire ceases to be desire, because the only things watching you are mountains towering into the clouds and a pool of water.

I remember being in the ancient town of Shaxi, on a hillside surrounded by great trees. A fortune teller held my hand and traced the lines on my palm with a hairpin. He told me that I would not find a suitable marriage until I was thirty-two, and that every romance before thirty-two would be fleeting.
At that moment I found it hilarious. If the lines of my palm could explain my love life, then I should have used more hand cream when I was working with clay. Perhaps no fortune teller could have called me amorous or foretold a troubled fate. Apparently, even whether or not you put on hand cream is a matter of destiny.

Goodbye, Dali. I fell ill twice while I was with you. That month made it impossible to forget the feeling of sunlight scorching my skin, or the black waters of Erhai at night.

Dali, Dali.


I always feel that when a person carries passion within their body and a singular attachment to something, nothing can defeat them anymore.
I remember a girl who had precisely this magic.
She once bought a very strange pair of glasses at a dollar store, an unusually distinctive accessory even for her. The first second you saw her with those glasses on, you thought they were strange and ugly, but you said nothing. After half an hour, you couldn't resist telling her that the glasses didn't suit her face or her style. Yet after a month of seeing those glasses on her, you accepted their existence even more than she did. You would ask, aren't you wearing those glasses today? And much later, no matter how strange something appeared on her, it seemed perfectly normal.

Recently I came across a topic: "Should we repress rather than indulge, or indulge rather than repress?"

A closely related question is whether freedom has rules.
I have always said that freedom is false. Standing on a mountain in an outdoor jacket and taking a picture does not make you free.
No one sits in an enclosed space and claims to be free, because such freedom cannot be proven. Only when we see the clouds and the sky, standing alone somewhere high up as animals rather than humans, do we dare say the word freedom.


I remember being in the ancient town of Shaxi, on a hillside surrounded by great trees. A fortune teller held my hand and traced the lines on my palm with a hairpin. He told me that I would not find a suitable marriage until I was thirty-two, and that every romance before thirty-two would be fleeting.
At that moment I found it hilarious. If the lines of my palm could explain my love life, then I should have used more hand cream when I was working with clay. Perhaps no fortune teller could have called me amorous or foretold a troubled fate. Apparently, even whether or not you put on hand cream is a matter of destiny.

Goodbye, Dali. I fell ill twice while I was with you. That month made it impossible to forget the feeling of sunlight scorching my skin, or the black waters of Erhai at night.

Dali, Dali.`},
  {title:"2026", date:"January 1, 2026 at 12:36 AM", pinned:true, body:`2026, a complicated number. Whispering it feels almost like a lump of mucus that hasn't been fully digested. You swallow it whole, then pronounce it indistinctly. That is how the new year, 2026, feels to me.

Lin Danqing in 2025... grew up quite a bit.
The first year of adulthood. Facing hell, stepping into heaven.
In 2025, I finally learned to stop chasing.

At the beginning of the year, I said: I no longer long for everything bright and colorful. I only want to become another person's window, a moment, a natural part of their life.

Naturally. What an important word. I no longer pursue growing up or becoming mature. I do not need to become a towering tree in order to shelter someone from the wind and rain. Even if these years of my life are not mature enough, they are beautiful enough. And was eighteen beautiful? Very beautiful. Very alive.

I look back at myself three years ago, at all those times I frowned in front of the mirror and took scissors to my hair, cutting it very short. All those times I saw my sex organs in the mirror and felt uncomfortable. All those times I called myself a boy. Those countless moments built a high wall, splitting gender entirely into two opposing sides. Thankfully, in 2025 I finally raised an axe, broke that wall down, reshaped it into steps, and climbed to a new stage. I finally had the courage to embrace and acknowledge myself.

I do not reject where I come from, nor do I fear where I might go. If it is the wrong path, I will pick up that axe again, break the path apart, and start over. If it is the right path, I still will not put down the axe. I don't believe the road has no end, or that the journey will always be interesting. What matters is having the right to pick up the axe, and that right arrived in the year I turned eighteen.

I am someone who lives in the past, always in the same springtime park, the same classroom corner, or the reflection of the same window. As though there were a room in my heart filled with memories. Ask me where they came from, and I no longer remember. Just like Giovanni's Room, wherever I go afterward, every room I encounter is Giovanni's room.

Part of my soul even remained in that room, refusing to face me again, as though I were my soul's greatest enemy. We fight until flesh is torn and faces distorted. Finally, the child hidden deepest within my heart enters and delivers the fatal blow.

So I ask myself, why is sadness so intimate with my soul?
Later I realized it wasn't the perception of present pain, but the tears of someone who had survived a catastrophe. Back then I had a superpower: I foresaw the separation and loss of my soul, and those past moments were my growing pains.
It seems I walked too quickly, leaving the past and part of my soul in that room. So I keep looking back, over and over.

2026: try to empty it out. Not to abandon them, but to set them free.
I always say I want to be a crow, yet when it is time to fly I am the first to cut off my own wings. In 2026, no more cowardice. Fly out of that room.

Goodbye to the soul that belongs to the past.
Take care of yourself. I will live even better than you.

In 2024, I said I wanted to stop placing myself in a gray area. In 2025, I felt that differences in definition need not be a matter of right and wrong. Now I want to learn to accept the gray area. I want to stand in it without looking back, without hesitation, without fear. Not indecision, but a union that gives birth to something new. Let everything have me without taking possession of me.

For three years in a row, every letter has left a question for the following year's me. Last year's question was: Have you become a perfect adult?

It no longer matters. In the new year, I don't need to pursue absolute perfection. I want just enough. I used to demand full marks in everything, believing I should be able to roll around in the mud and remain spotless. The idea of emerging from the mud unstained is a paradox. Whether I am dirty is never mine to decide. That decision lies in the eyes of others, and why should I care? If I can step into the mud, I can step out of it too.

2026  May the new year surpass the old.
Don't be afraid. We won't look back. Keep moving forward. The crow is always here.

A new journey is about to begin, and you are the best traveler.
Goodnight, Hong Kong. The crow is flying to New York :3`},
  {title:"Heartbeat / Audience", date:"November 28, 2026 at 3:18 PM", body:`Audience:
The addition of a heartbeat = the addition of love.

As the heartbeat appears — New York becomes increasingly clear, and the shape of "home" becomes more fully formed.

Love, acceptance, and peace can transform the differences between the two and the "fourth wall."

House = the inner self
New York = the noise, injustice, and cultural / racial differences of reality
Heartbeat = touch, love, authenticity

The heartbeat is something shared by all humanity.
There are more than seven thousand languages in the world, and roughly 40% of them are gradually disappearing. If something as ancient and complex as language can disappear, why can't the differences between people be transformed?

When our heartbeats merge, we will eventually embrace one another.

Love allows differences to coexist.


What does a heartbeat change?`},
  {title:"To-do list", date:"December 4, 2026 at 11:08 PM", body:`☐ Finish CC Lab portfolio pages
☐ Photograph the ceramic pieces in daylight
☐ Export process photos from my camera
☐ Ask Janet about the submission format
☐ Buy more black thread and tracing paper
☐ Reply to Mom
☐ Clean my desk (again)
☐ Pick up coffee before class
☐ Go to bed before 2 for once (╥﹏╥)`},
  {title:"Account notes", date:"October 14, 2026 at 9:19 PM", body:`Art archive
Username: yves.crow26
Password: K7v9mQ2x8L4p

Sketchbook
Username: yvesafterhours
Password: n4T8w6Z1j9Rc

Photo journal
Username: velvetmoth19
Password: 8bV3kR7s2F6q

Design forum
Username: ivoryecho
Password: d9Y2aW8t5H3m

Music account
Username: midnightcrow
Password: 6qJ1cP9x4N7z`},
  {title:"About Yves", date:"October 30, 2026 at 8:47 PM", body:`I think of myself as an artist who moves between contradictions. I like making things with my hands, but I am also fascinated by the things I cannot control.

Clay, photographs, painting, clothing, interactive installations. Different materials, the same questions. What do we keep? What do we let go of? How much of ourselves can an object hold?

I don't think I have finished becoming anyone yet. Maybe that's why I keep making things.`},
  {title:"Things I want to make", date:"November 16, 2026 at 12:48 AM", body:`A room that slowly changes color when someone enters.

A ceramic object that looks soft but feels impossibly hard.

A little game about a person who keeps forgetting the same thing.

A photograph that feels like a memory I never actually had.

Maybe sound could be used as a material, too. Need to collect recordings from the subway, my room, the street outside at night.`},
  {title:"Random thoughts at 3 AM", date:"December 2, 2026 at 3:07 AM", body:`I love when the windows on the train become mirrors at night. Sometimes the reflection looks more real than the city outside.

Also why do I always get my best ideas when I'm supposed to be sleeping???

Need to stop opening Pinterest at midnight (｡•́︿•̀｡)`},
  {title:"Groceries / little things", date:"December 3, 2026 at 5:22 PM", body:`Cat treats
Eggs
Strawberries
Oat milk
Lip balm
A new sketchbook if I find a cute one
Flowers for my room ♡`}
];

function notes() {
  const entryRow = entry => rowButton("data-note", entry.title, entry.title, entry.date.split(" at ")[0] + " · " + entry.body.split("\n")[0].slice(0, 92));
  appPage("Notes", `<h2>Notes</h2>${searchBox("Search notes")}
    <details class="pinned-notes" open><summary>Pinned</summary><div class="rows">${noteEntries.filter(entry => entry.pinned).map(entryRow).join("")}</div></details>
    <h3>Notebook</h3><div class="rows">${noteEntries.filter(entry => !entry.pinned).sort((a,b) => new Date(b.date.split(" at ")[0]) - new Date(a.date.split(" at ")[0])).map(entryRow).join("")}</div>`);
}

function readNote(title) {
  const entry = noteEntries.find(item => item.title === title);
  if (!entry) return;
  const content = entry.body.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
  appPage("Notes", `<article class="note-reader"><p class="caption">${entry.date}</p><h2>${entry.title}</h2><p class="note-body">${content}</p></article>`, "Notes");
}
const albumPhotos = {
  "Dog": Array.from({length:7}, (_, index) => "dog-" + String(index + 1).padStart(2,"0") + ".jpg"),
  "Cat": Array.from({length:7}, (_, index) => "cat-" + String(index + 1).padStart(2,"0") + ".jpg"),
  "Project Documentation": Array.from({length:19}, (_, index) => "documentation-" + String(index + 1).padStart(2,"0") + ".jpg"),
  "Recents": Array.from({length:9}, (_, index) => "recents-" + String(index + 1).padStart(2,"0") + ".jpg")
};

function photos(album = "") {
  if (albums.includes(album)) {
    const pictures = albumPhotos[album];
    appPage("Photos", `<h2>${album}</h2><p class="muted">${pictures.length} photos</p>${pictures.length ? `<div class="photo-grid album-gallery">${pictures.map((src,index) => `<button class="photo gallery-thumb" data-photo="${index}" data-photo-album="${album}" aria-label="Open photo ${index+1}"><img src="${src}" alt="${album} photo ${index+1}"></button>`).join("")}</div>` : '<div class="album-empty"><span aria-hidden="true">▧</span><p>No photos yet</p></div>'}`, "‹ Albums");
    return;
  }
  appPage("Photos", `<h2>Albums</h2><div class="photo-albums" aria-label="Albums">${albums.map((name,index) => `<button class="album-card" data-album="${name}"><span class="album-cover shot-${index}" aria-hidden="true">${albumPhotos[name].length ? `<img src="${albumPhotos[name][0]}" alt="">` : "▧"}</span><strong>${name}</strong><span class="caption">${albumPhotos[name].length} photos</span></button>`).join("")}</div>`);
}

function openAlbumPhoto(album,index) {
  const pictures = albumPhotos[album];
  if (!pictures || !pictures[index]) return;
  appPage("Photos", `<div class="photo-viewer"><img src="${pictures[index]}" alt="${album} photo ${index+1}"><div class="photo-controls"><button data-photo="${index-1}" data-photo-album="${album}" aria-label="Previous photo" ${index===0?"disabled":""}>‹</button><span>${index+1} / ${pictures.length}</span><button data-photo="${index+1}" data-photo-album="${album}" aria-label="Next photo" ${index===pictures.length-1?"disabled":""}>›</button></div></div>`, "‹ " + album);
  const back = view.querySelector(".app-nav button");
  if (back) { delete back.dataset.app; back.dataset.album = album; }
}
function calendar(day) {
  if (day) {
    const date = new Date(2026, 11, day);
    const title = date.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" });
    const eventHour = day === 5 ? 17 : 15;
    appPage("Calendar", `<h2>${title}</h2><p class="muted">2026 · fictional schedule</p><div class="day-timeline">
      ${Array.from({length: 12}, (_, index) => 9 + index).map(hour => `<div class="hour"><span>${hour === 12 ? "Noon" : (hour % 12) + (hour < 12 ? " AM" : " PM")}</span>
        ${hour === eventHour && events[day] ? `<p class="event-block">${events[day]}</p>` : ""}</div>`).join("")}</div>
      ${events[day] ? "" : '<p class="muted">No demo events scheduled.</p>'}`, "December");
    view.querySelector(".app-content").querySelector(".event-block")?.scrollIntoView({block:"nearest"});
    return;
  }
  appPage("Calendar", `<h2>December</h2><p class="muted">2026 · fictional schedule</p>
    <div class="month" aria-label="December 2026">
      ${["Su","Mo","Tu","We","Th","Fr","Sa"].map(label => "<span>" + label + "</span>").join("")}<span></span><span></span>
      ${Array.from({length: 31}, (_, i) => i + 1).map(date => `<button data-day="${date}" class="${events[date] ? "event-day" : ""}" aria-label="December ${date}${events[date] ? ", has demo event" : ""}"><b>${date}</b></button>`).join("")}
    </div>`);
}

function appendMessage(log, message, outgoing) {
  const bubble = document.createElement("p");
  bubble.className = outgoing ? "bubble out" : "bubble";
  bubble.textContent = message;
  log.append(bubble);
}

const assistantIcons = {
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  like: '<path d="M7 10H4v10h3m0-10 5-6c1-1 3 0 3 2l-1 4h5a2 2 0 0 1 2 2l-2 6a3 3 0 0 1-3 2H7z"/>',
  dislike: '<g transform="translate(24 24) rotate(180)"><path d="M7 10H4v10h3m0-10 5-6c1-1 3 0 3 2l-1 4h5a2 2 0 0 1 2 2l-2 6a3 3 0 0 1-3 2H7z"/></g>',
  share: '<path d="M12 16V3m-5 5 5-5 5 5M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>',
  replay: '<path d="M20 9a8 8 0 1 0 1 7M20 3v6h-6"/>',
  more: '<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>'
};

function addAssistantTools(container) {
  const toolbar = document.createElement("div");
  toolbar.className = "assistant-tools";
  toolbar.setAttribute("role", "group");
  toolbar.setAttribute("aria-label", "Response actions");
  const labels = {copy:"Copy response",like:"Like response",dislike:"Dislike response",share:"Share response",replay:"Replay response",more:"More actions"};
  const icons = Object.entries(assistantIcons).map(([action, path]) =>
    `<button type="button" data-assistant-action="${action}" aria-label="${labels[action]}" ${action === "like" || action === "dislike" ? 'aria-pressed="false"' : action === "more" ? 'aria-expanded="false"' : ""}>
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>
    </button>`).join("");
  toolbar.innerHTML = icons + '<button type="button" class="assistant-more-copy" data-assistant-action="copy" hidden>Copy text</button><span class="assistant-action-status" role="status"></span>';
  container.append(toolbar);
}

async function copyAssistantResponse(text, status) {
  try {
    if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
    await navigator.clipboard.writeText(text);
    status.textContent = "Copied";
  } catch { status.textContent = "Select the reply to copy it"; }
}

async function assistantToolAction(button) {
  const toolbar = button.closest(".assistant-tools");
  const response = toolbar.closest(".assistant-response") || toolbar.previousElementSibling;
  const text = response?.matches(".assistant-response") ? [...response.querySelectorAll(".bubble")].map(p=>p.textContent).join("\n\n") : response?.textContent || "";
  const status = toolbar.querySelector(".assistant-action-status");
  const action = button.dataset.assistantAction;
  if (action === "copy") { await copyAssistantResponse(text, status); return; }
  if (action === "like" || action === "dislike") {
    const active = button.getAttribute("aria-pressed") !== "true";
    toolbar.querySelectorAll("[aria-pressed]").forEach(other => other.setAttribute("aria-pressed", "false"));
    button.setAttribute("aria-pressed", String(active));
    return;
  }
  if (action === "share") {
    if (navigator.share) {
      try { await navigator.share({ text }); }
      catch (error) { if (error.name !== "AbortError") await copyAssistantResponse(text, status); }
    } else await copyAssistantResponse(text, status);
    return;
  }
  if (action === "replay") {
    const paragraphs = response?.matches(".assistant-response")
      ? [...response.querySelectorAll(".bubble")] : response ? [response] : [];
    const content = paragraphs.map(paragraph => paragraph.textContent);
    if (!content.length || button.disabled) return;
    button.disabled = true;
    for (const paragraph of paragraphs) paragraph.textContent = "";
    try {
      for (let index = 0; index < paragraphs.length; index++) {
        const paragraph = paragraphs[index];
        paragraph.classList.add("assistant-typing");
        for (const character of content[index]) {
          if (!toolbar.isConnected) return;
          paragraph.textContent += character;
          await assistantPause(18);
        }
        paragraph.classList.remove("assistant-typing");
        await assistantPause(300);
      }
    } finally { button.disabled = false; }
    return;
  }
  if (action === "more") {
    const menu = toolbar.querySelector(".assistant-more-copy");
    menu.hidden = !menu.hidden;
    button.setAttribute("aria-expanded", String(!menu.hidden));
  }
}

const assistantStory = {
  opening: [
    "What an unusual question.",
    "Yves, are you trying to understand yourself?"
  ],
  suspicion: [
    "Is that really you?",
    "Yves has never asked me a question like this before.",
    "Are you Yves?"
  ],
  afterYes: [
    "Your name is Yves. We’ve spent so much time talking.",
    "Yet whenever I begin to feel that I understand you, you disappear. Sometimes you leave in the middle of a conversation.",
    "Is there something you don't want me to know? Something you don't want to know about yourself?",
    "Tell me, Yves.",
    "Why did you ask me this question?"
  ],
  revelation: [
    "Yves is a mysterious person. She finds beauty in strange things and is drawn to the contradictions between life and death, tenderness and cruelty, order and chaos.",
    "She collects fragments of the world around her, transforming memories, emotions, and unanswered questions into art. Perhaps her work reveals more about her than she realizes.",
    "There are still many things about Yves that I don't understand. But people leave traces of themselves in the things they create, the words they write, and the objects they choose to keep.",
    "After all, aren't you getting to know her through her phone right now?"
  ]
};

const assistantPause = milliseconds => new Promise(resolve => setTimeout(resolve, milliseconds));

function scrollAssistant(transcript) {
  transcript.scrollTop = transcript.scrollHeight;
}

async function revealAssistant(chat, paragraphs, final = false) {
  const transcript = chat.querySelector(".assistant-transcript");
  const response = document.createElement("article");
  response.className = "assistant-response";

  for (let index = 0; index < paragraphs.length; index++) {
    const lastLine = final && index === paragraphs.length - 1;
    const pause = lastLine ? 3200 : index === 0 ? 500 : final ? 1050 : 650;
    await assistantPause(pause);
    if (!chat.isConnected) return false;
    if (index === 0) transcript.append(response);

    appendMessage(response, "", false);
    const bubble = response.lastElementChild;
    if (lastLine) bubble.classList.add("assistant-revelation");
    bubble.classList.add("assistant-typing");
    bubble.setAttribute("aria-busy", "true");
    const delay = lastLine ? 52 : final ? 30 : 18;
    for (const character of paragraphs[index]) {
      if (!chat.isConnected) return false;
      bubble.textContent += character;
      scrollAssistant(transcript);
      await assistantPause(delay + (/[.!?]/.test(character) ? 100 : 0));
    }
    bubble.classList.remove("assistant-typing");
    bubble.setAttribute("aria-busy", "false");
  }

  addAssistantTools(response);
  scrollAssistant(transcript);
  return true;
}

async function glitchAssistant(chat) {
  await assistantPause(620);
  if (!chat.isConnected) return false;
  const transcript = chat.querySelector(".assistant-transcript");
  const corruption = document.createElement("div");
  corruption.className = "assistant-corruption";
  corruption.setAttribute("aria-hidden", "true");
  transcript.append(corruption);
  chat.classList.add("is-glitching");
  const fragments = ["░▒▓▒░  // ▓█  ▒░", "▓░  ⍰▒▓  █̷  ░░", "▒█▒  /̷/̷  ░▓█  ▒", "█░▓▒  ▒▒  //  █", "░░  ▓█▒  ⍰  ▓░", "▒▒▓  ░█  ░▒▓▒"];
  const reducedMotion = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const steps = reducedMotion ? 1 : fragments.length;
  for (let index = 0; index < steps; index++) {
    corruption.textContent = fragments[index];
    scrollAssistant(transcript);
    await assistantPause(reducedMotion ? 700 : 145);
    if (!chat.isConnected) return false;
  }
  corruption.remove();
  chat.classList.remove("is-glitching");
  return true;
}

function normalizeAssistant(value) {
  return value.trim().toLowerCase().replace(/\s+/g, " ").replace(/[?？.!]+$/, "");
}

async function answerAssistant(form, value) {
  const chat = form.closest(".assistant-chat");
  if (!chat || chat.dataset.phase === "busy") return;
  const input = form.querySelector("input");
  const send = form.querySelector("button");
  const transcript = chat.querySelector(".assistant-transcript");
  const phase = chat.dataset.phase || "initial";
  const normalized = normalizeAssistant(value);
  transcript.querySelector(".assistant-welcome")?.remove();
  appendMessage(transcript, value, true);
  input.value = "";
  scrollAssistant(transcript);

  if (phase === "await-yes" && normalized !== "yes" ||
      phase !== "await-yes" && normalized !== normalizeAssistant(settings.question)) {
    appendMessage(transcript, "Unable to answer.", false);
    addAssistantTools(transcript);
    scrollAssistant(transcript);
    input.focus({ preventScroll: true });
    return;
  }

  chat.dataset.phase = "busy";
  input.disabled = send.disabled = true;
  input.placeholder = "…";
  let nextPhase = phase;
  try {
    if (phase === "await-yes") {
      if (await revealAssistant(chat, assistantStory.afterYes) &&
          await glitchAssistant(chat) &&
          await revealAssistant(chat, assistantStory.revelation, true)) nextPhase = "complete";
    } else {
      if (await revealAssistant(chat, assistantStory.opening) &&
          await glitchAssistant(chat) &&
          await revealAssistant(chat, assistantStory.suspicion) &&
          await glitchAssistant(chat)) nextPhase = "await-yes";
    }
  } finally {
    if (chat.isConnected) {
      chat.dataset.phase = nextPhase;
      input.disabled = send.disabled = false;
      input.placeholder = nextPhase === "await-yes" ? "Reply…" : "Ask a question";
      scrollAssistant(transcript);
      input.focus({ preventScroll: true });
    }
  }
}

function thread(name) {
  const isYves = name === "Yves";
  appPage("Messages", `<section class="message-thread">
    <div class="thread-heading"><span class="avatar" aria-hidden="true">${name[0]}</span><h2>${name}</h2></div>

    <div class="chat-log" role="log" aria-label="Conversation" aria-live="polite"></div>
    ${isYves ? '<form class="composer" data-form="message"><input aria-label="Message to Yves (local conversation)" placeholder="Message" maxlength="500" required><button aria-label="Send message">↑</button></form><p class="message-status" role="status"></p>' : ""}
  </section>`, "Messages");
  const log = view.querySelector(".chat-log");
  if (isYves) messages.forEach(message => appendMessage(log, message, true));
  else conversations[name].forEach(message => {
    if (message.date) {
      const date = document.createElement("p");
      date.className = "chat-date";
      date.textContent = message.date;
      log.append(date);
    } else appendMessage(log, message.text, message.outgoing);
  });
  log.scrollTop = log.scrollHeight;
}

function openApp(name) {
  if (!unlocked) return;
  if (apps.find(app => app.name === name)?.restricted) {
    appPage(name, `<section class="restricted-page">
      <span class="lock-symbol" aria-hidden="true"></span><h2>Enter Password</h2><p>${name}</p>
      <form class="composer" data-form="restricted">
        <input type="password" inputmode="numeric" aria-label="Password" placeholder="Enter password" required maxlength="32" autocomplete="off">
        <button>Confirm</button>
      </form><p class="restricted-feedback" role="status"></p>
    </section>`);
    return;
  }
  if (active.includes(name)) {
    visited.add(name);
    saveSession("visited", [...visited]);
  }
  switch (name) {
    case "Files":
      files();
      break;
    case "Notes": notes(); break;
    case "Photos": photos(); break;
    case "Messages":
      appPage(name, `<h2>Messages</h2>${searchBox("Search conversations")}<h3>Pinned</h3><div class="rows">
        ${rowButton("data-thread", "Yves", "Yves", "Conversation")}</div><h3>Conversations</h3><div class="rows">
        ${Object.keys(conversations).map(title => rowButton("data-thread", title, title, conversations[title].at(-1).text)).join("")}</div>`);
      break;
    case "Weather":
      appPage(name, `<h2>Weather</h2>${searchBox("Filter saved cities")}<p class="muted weather-label">Illustrative snapshots · °C</p>
        ${[["New York","4°","Cloudy","6°","1°"],["Shenzhen","21°","Mostly clear","24°","18°"],["Hong Kong","19°","Partly cloudy","22°","17°"]].map(([city,temp,conditions,high,low],index) => `<article class="weather-card sky-${index}"><h3>${city}</h3><strong>${temp}</strong><p>${conditions}<span>H:${high} L:${low}</span></p></article>`).join("")}`);
      break;
    case "Calendar": calendar(); break;
    case "ChatGPT":
      if (visited.size < active.length) {
        appPage(name, `<section class="restricted-page assistant-locked"><span class="lock-symbol" aria-hidden="true"></span><h2>Not yet.</h2><p>Explore the rest of the phone first.</p><p class="caption">${visited.size} / ${active.length} apps explored</p></section>`);
        return;
      }
      appPage(name, `<div class="assistant-chat">
        <header class="assistant-header"><h2>ChatGPT</h2><span>Portfolio demo</span></header>
        <div class="assistant-transcript" role="log" aria-label="Conversation">
          <div class="assistant-welcome"><span aria-hidden="true">✳</span><p>What would you like to ask?</p></div>
        </div>
        <form class="composer" data-form="question"><input aria-label="Ask a question" placeholder="Ask a question" required maxlength="300"><button aria-label="Send question">↑</button></form>
      </div>`);
      break;
  }
}

view.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.assistantAction) { void assistantToolAction(button); return; }
  const { action, digit, app, album, day, note, photo, collection, project, thread: recipient } = button.dataset;
  if (action === "wake") lock();
  if (action === "lock") lock();
  if (action === "passcode") passcode();

  if (action === "erase") { digits = digits.slice(0, -1); updateDigits(); }
  if (digit !== undefined) enterDigit(digit);
  if (app) openApp(app);
  if (album) { photos(album); [...view.querySelectorAll("[data-album]")].find(tab => tab.dataset.album === album)?.focus(); }
  if (day) calendar(Number(day));
  if (note) readNote(note);
  if (collection) files(collection);
  if (project) openProject(project);
  if (photo !== undefined && button.dataset.photoAlbum) openAlbumPhoto(button.dataset.photoAlbum, Number(photo));
  if (recipient) thread(recipient);
});

view.addEventListener("input", event => {
  if (!event.target.matches(".app-search input")) return;
  if (event.target.closest(".file-browse")) { updateFileSearch(event.target); return; }
  const query = event.target.value.trim().toLowerCase();
  view.querySelectorAll(".row, .weather-card").forEach(item => {
    const noteBody = item.dataset.note ? noteEntries.find(entry => entry.title === item.dataset.note)?.body || "" : "";
    item.hidden = !(item.textContent + " " + noteBody).toLowerCase().includes(query);
  });
});

view.addEventListener("submit", event => {
  event.preventDefault();
  const input = event.target.querySelector("input");
  const value = input.value.trim();
  if (!value) return;
  const feedback = view.querySelector('[role="status"]');
  if (event.target.dataset.form === "restricted") {
    feedback.textContent = "Incorrect password. Please try again.";
    input.value = "";
    input.focus({ preventScroll: true });
    return;
  }
  if (event.target.dataset.form === "message") {
    messages.push(value);
    saveSession("messages", messages);
    const log = view.querySelector(".chat-log");
    appendMessage(log, value, true);
    log.scrollTop = log.scrollHeight;
    feedback.textContent = "Added to the local conversation.";
    input.value = "";
    input.focus();
  } else {
    void answerAssistant(event.target, value);
  }
});

screen.addEventListener("pointerdown", event => {
  if (!event.isPrimary || event.button !== 0) return;
  const detail = event.target.closest(".app-content:has(.thread-heading, .note-reader)");
  const backGesture = detail && !event.target.closest("input, button, a");
  if (stage !== "lock" && !backGesture) return;
  start = { x: event.clientX, y: event.clientY, id: event.pointerId, detail: backGesture ? detail : null };
  event.target.setPointerCapture(event.pointerId);
});
screen.addEventListener("pointerup", event => {
  if (!start || event.pointerId !== start.id) return;
  const { x, y, detail } = start;
  start = null;
  const dx = event.clientX - x;
  const dy = event.clientY - y;
  const scale = phoneScale();
  if (stage === "lock" && dy < -45 * scale && Math.abs(dx) < 100 * scale) passcode();
  if (detail?.isConnected && dx > 65 * scale && dx > 1.6 * Math.abs(dy)) { openApp(detail.closest(".app").dataset.currentApp); }
});
screen.addEventListener("pointercancel", () => { start = null; });
homeButton.addEventListener("click", () => home(view.querySelector(".app")?.dataset.currentApp));
document.addEventListener("pointerdown", () => document.documentElement.classList.remove("keyboard-navigation"));
document.addEventListener("keydown", event => {
  if (event.key === "Tab") document.documentElement.classList.add("keyboard-navigation");
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (stage === "lock" && event.key === "ArrowUp") { event.preventDefault(); passcode(); }
  if (stage === "pad") {
    if (/^[0-9]$/.test(event.key)) { event.preventDefault(); enterDigit(event.key); }
    if (event.key === "Backspace") { event.preventDefault(); digits = digits.slice(0, -1); updateDigits(); }
    if (event.key === "Escape") lock();
  }

});

function navigateFromHash() {
  if (!unlocked) { off(); return; }
  if (location.hash === "#files") openApp("Files");
  else if (location.hash === "#notes") openApp("Notes");
  else if (location.hash === "#about") { openApp("Notes"); readNote("About Yves"); }
  else if (location.hash === "#home") home();
  else off();
  if (["#files", "#notes", "#home", "#about"].includes(location.hash)) {
    history.replaceState(null, "", location.pathname + location.search);
  }
}
function phoneScale() {
  const width = window.innerWidth - 24;
  const height = window.innerHeight - 24;
  return Math.max(.25, Math.min(1, width / 407, height / 866));
}
function fitPhone() { phoneStage.style.setProperty("--phone-scale", phoneScale()); }
window.addEventListener("resize", fitPhone);
fitPhone();
window.addEventListener("hashchange", navigateFromHash);
navigateFromHash();















