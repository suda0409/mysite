const performances = [
  { artist: "Juniper Vale", genre: "Pop", day: "sat",  start: 17, minutes: 40 },
  { artist: "Quiet Harbor Club", genre: "Indie / Alternative", day: "sat",  start: 18, minutes: 40 },
  { artist: "Rosie Calloway", genre: "Pop", day: "sat",  start: 19, minutes: 40 },
  { artist: "The Velvet Signal", genre: "Indie / Alternative", day: "sat",  start: 20, minutes: 60 },
  { artist: "Lena Starling", genre: "Pop", day: "sat",  start: 16, minutes: 40 },
  { artist: "Moth & Meridian", genre: "Indie / Alternative", day: "sat",  start: 17, minutes: 40 },
  { artist: "Mira Solenne", genre: "Pop", day: "sat",  start: 18, minutes: 40 },
  { artist: "Glasshouse Weather", genre: "Indie / Alternative", day: "sat",  start: 19, minutes: 40},
  { artist: "Cass Holloway", genre: "Pop", day: "sat",  start: 17, minutes: 50 },
  { artist: "Saltwater Letters", genre: "Indie / Alternative", day: "sat",  start: 18, minutes: 50 },
  { artist: "Ivy Marlowe", genre: "Pop", day: "sat", start: 19, minutes: 50 },
  { artist: "Static Orchard", genre: "Indie / Alternative", day: "sat", start: 20, minutes: 50 },
  { artist: "Nico Ember", genre: "Pop", day: "sun",  start: 17, minutes: 40 },
  { artist: "Pale Atlas", genre: "Indie / Alternative", day: "sun",  start: 18, minutes: 40 },
  { artist: "Tessa Lumen", genre: "Pop", day: "sun", start: 19, minutes: 40 },
  { artist: "Hollow Radio", genre: "Indie / Alternative", day: "sun",  start: 20, minutes: 60},
  { artist: "Skye DelacroixI", genre: "Pop", day: "sun",  start: 16, minutes: 40 },
  { artist: "Lantern Theory", genre: "Indie / Alternative", day: "sun",  start: 17, minutes: 40},
  { artist: "Remy Sterling", genre: "Pop", day: "sun",  start: 18, minutes: 40 },
  { artist: "Cedar Postcard", genre: "Indie / Alternative", day: "sun",  start: 19, minutes: 40 },
  { artist: "Gia Paloma", genre: "Pop", day: "sun",  start: 17, minutes: 50 },
  { artist: "Small Comet Society", genre: "Indie / Alternative", day: "sun",  start: 18, minutes: 50},
  { artist: "Jules Avalon", genre: "Pop", day: "sun",  start: 19, minutes: 50 },
  { artist: "Slow Parade", genre: "Indie / Alternative", day: "sun",  start: 20, minutes: 50 },
];

// カテゴリのタブ
const performanceTabs = document.querySelectorAll(".day-button");

// タブを選ぶ: aria-selected と tabindex を付け替え、そのカテゴリで描き直す
const activateTab = (selectedTab) => {
  for (const tab of performanceTabs) {
    tab.setAttribute("aria-selected", "false");
    tab.setAttribute("tabindex", "-1");
  }
  selectedTab.setAttribute("aria-selected", "true");
  selectedTab.setAttribute("tabindex", "0");
};

// ←→ キーで、となりのタブへ移って選ぶ
const moveTab = (event) => {
  let index = 0;
  for (let i = 0; i < performances.length; i++) {
    if (performanceTabs[i] === event.currentTarget) {
      index = i;
    }
  }

  let nextIndex = index;
  if (event.key === "ArrowRight") {
    nextIndex = (index + 1) % performanceTabs.length;
  } else if (event.key === "ArrowLeft") {
    nextIndex = (index + performanceTabs.length - 1) % performanceTabs.length;
  } else {
    return;
  }

  const nextTab = performanceTabs[nextIndex];
  activateTab(nextTab);
  nextTab.focus();
};

for (const tab of performanceTabs) {
  tab.addEventListener("click", (event) => {
    activateTab(event.currentTarget);
  });
  tab.addEventListener("keydown", moveTab);
}

// 日の表示の名前
const dayLabels = {
  sat: "1.2 SAT",
  sun: "1.3 SUN",
};

// 日の並び順（DAY 1 が先）
const dayOrder = {
  sat: 0,
  sun: 1,
};

// タイムテーブルの 1 組分（li）を作って返す。isFavorite が true なら ☆ を押した状態（★）にする
const createTimetableItem = (performance, isFavorite) => {
  const item = document.createElement("li");
  item.classList.add("timetable-item");
  item.dataset.stage = performance.stage;

  const timeLabel = document.createElement("p");
  timeLabel.classList.add("timetable-time");
  timeLabel.textContent = `${performance.start}:00`;

  const artistName = document.createElement("h3");
  artistName.classList.add("timetable-artist");
  artistName.textContent = performance.artist;

  const genreLabel = document.createElement("p");
  genreLabel.classList.add("timetable-genre");
  genreLabel.textContent = `${performance.genre}・${performance.minutes}分`;

  const favoriteButton = document.createElement("button");
  favoriteButton.setAttribute("type", "button");
  favoriteButton.classList.add("favorite-button");
  favoriteButton.dataset.artist = performance.artist;
  favoriteButton.setAttribute("aria-label", `${performance.artist} をマイタイムテーブルに入れる`);
  if (isFavorite) {
    favoriteButton.setAttribute("aria-pressed", "true");
    favoriteButton.textContent = "★";
  } else {
    favoriteButton.setAttribute("aria-pressed", "false");
    favoriteButton.textContent = "☆";
  }

  item.append(timeLabel, artistName, genreLabel, favoriteButton);
  return item;
};

// マイタイムテーブルの 1 組分（li）を作って返す。isOverlap が true なら重なりの印を付ける
const createFavoriteItem = (performance, isOverlap) => {
  const item = document.createElement("li");
  item.classList.add("favorite-item");
  item.dataset.stage = performance.stage;
  if (isOverlap) {
    item.classList.add("is-overlap");
  }

  const time = document.createElement("p");
  time.classList.add("favorite-time");
  time.textContent = `${dayLabels[performance.day]} ${performance.start}:00`;

  const artist = document.createElement("p");
  artist.classList.add("favorite-artist");
  artist.textContent = performance.artist;

  item.append(time, artist);
  return item;
};

// アーティスト名の配列から出演のデータを集め、DAY 1 → DAY 2、同じ日は開始時刻の早い順に並べて返す
const pickFavorites = (names) => {
  const list = performances.filter((performance) => names.includes(performance.artist));
  return list.toSorted((a, b) => {
    if (a.day !== b.day) {
      return dayOrder[a.day] - dayOrder[b.day];
    }
    return a.start - b.start;
  });
};

// 仕様書のとおりに、マイタイムテーブルを作りましょう
const timetableList = document.querySelector("#timetable-list");
const timetableCount = document.querySelector("#timetable-count");
const dayButtons = document.querySelectorAll(".day-button");
const favoriteList = document.querySelector("#favorite-list");
const favoriteCount = document.querySelector("#favorite-count");
const favoriteEmpty = document.querySelector("#favorite-empty");
const favoriteWarning = document.querySelector("#favorite-warning");
const favoriteClear = document.querySelector("#favorite-clear");

// 保存したお気に入りを読む。無いとき・読めないときは空の配列を返す
const loadFavorites = () => {
  const saved = localStorage.getItem("nwf-favorites");
  if (saved === null) {
    return [];
  }
  try {
    const names = JSON.parse(saved);
    return names.filter((name) => performances.some((performance) => performance.artist === name));
  } catch (error) {
    console.warn("保存したお気に入りを読めなかったので、空から始めます", error.message);
    return [];
  }
};

// 画面の元になる状態。変えるときは、かならず setState を通す
let state = {
  day: "sat",
  favorites: loadFavorites(),
};

// 並べたお気に入りのうち、同じ日・同じ開始時刻のほかの出演があるもののアーティスト名を返す
const findOverlaps = (favorites) => {
  const overlapped = favorites.filter((a) => {
    return favorites.some((b) => a.artist !== b.artist && a.day === b.day && a.start === b.start);
  });
  return overlapped.map((performance) => performance.artist);
};

// 状態から、日のボタン・タイムテーブル・マイタイムテーブルを描き直す
const render = () => {
  for (const button of dayButtons) {
    if (button.dataset.day === state.day) {
      button.setAttribute("aria-pressed", "true");
    } else {
      button.setAttribute("aria-pressed", "false");
    }
  }
  const list = performances
    .filter((performance) => performance.day === state.day)
    .toSorted((a, b) => a.start - b.start);
  timetableList.textContent = "";
  for (const performance of list) {
    const isFavorite = state.favorites.includes(performance.artist);
    timetableList.append(createTimetableItem(performance, isFavorite));
  }
  timetableCount.textContent = `${list.length}組を表示中`;

  const favorites = pickFavorites(state.favorites);
  const overlaps = findOverlaps(favorites);
  favoriteList.textContent = "";
  for (const performance of favorites) {
    favoriteList.append(createFavoriteItem(performance, overlaps.includes(performance.artist)));
  }
  favoriteCount.textContent = `${favorites.length}組`;
  favoriteEmpty.hidden = favorites.length > 0;
  if (overlaps.length > 0) {
    favoriteWarning.textContent = `時間が重なっています: ${overlaps.join("・")}`;
  } else {
    favoriteWarning.textContent = "";
  }
};

// 状態を変える入口。新しい状態にして、お気に入りを保存し、描き直す
const setState = (changes) => {
  state = { ...state, ...changes };
  localStorage.setItem("nwf-favorites", JSON.stringify(state.favorites));
  render();
};

for (const button of dayButtons) {
  button.addEventListener("click", (event) => {
    setState({ day: event.currentTarget.dataset.day });
  });
}

timetableList.addEventListener("click", (event) => {
  const button = event.target.closest(".favorite-button");
  if (button === null) {
    return;
  }
  const artist = button.dataset.artist;
  if (state.favorites.includes(artist)) {
    setState({ favorites: state.favorites.filter((name) => name !== artist) });
  } else {
    setState({ favorites: [...state.favorites, artist] });
  }
});

favoriteClear.addEventListener("click", () => {
  setState({ favorites: [] });
});

render();
