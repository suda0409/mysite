const cookings = [
  { name: "肉じゃが", category: "japanese-food",  CookingComent: "豚こま切れ肉、じゃがいも、にんじん、玉ねぎ", img: "nikuzyaga" },
  { name: "ラーメン", category: "chinese-food",  CookingComent: "中華麵、チャーシュー、煮卵", img: "ramen" },
  { name: "ホットケーキ", category: "sweets",  CookingComent: "ホットケーキミックス、卵、牛乳", img: "hotcake" },
  { name: "お雑煮", category: "japanese-food",  CookingComent: "切り餅、鶏もも肉、かまぼこ", img: "ozouni"  },
  { name: "チャーハン", category: "chinese-food",  CookingComent: "ベーコン、長ねぎ、卵", img: "tyahan" },
  { name: "いちごサンド", category: "sweets",  CookingComent: "パン、いちご、生クリーム", img: "itigosand" },
  { name: "ちらし寿司", category: "japanese-food",  CookingComent: "マグロ、サーモン、イクラ、卵", img: "tirashizushi"  },
  { name: "プリン", category: "sweets", CookingComent: "卵、牛乳、砂糖、バニラエッセンス", img: "pudding" },
];


// 講座のデータから、講座カードの一覧を作る
const cookingList = document.querySelector("#cooking-list");
const cookingCount = document.querySelector("#cooking-count");

// 講座 1 つ分のカード（li）を作って返す
const createCookingCard = (cooking) => {
  const card = document.createElement("li");
  card.classList.add("cooking-card");
  card.dataset.category = cooking.category;

  const icon = document.createElement("img");
  icon.classList.add("cooking-icon");
  icon.setAttribute("src", `images/icon-${cooking.img}.png`);
  icon.setAttribute("alt", "");

  const name = document.createElement("h3");
  name.classList.add("cooking-name");
  name.textContent = cooking.name;

  const text = document.createElement("p");
  text.classList.add("cooking-text");
  text.textContent = `買い物リスト：${cooking.CookingComent}`;

  card.append(icon, name, text);
  return card;
};

// category の講座を、入門を先にして描き、表示した数を書く
const renderCookings = (category) => {
  cookingList.textContent = "";
  let count = 0;
    for (const cooking of cookings) {
      if (category === "all" || cooking.category === category) {
        cookingList.append(createCookingCard(cooking));
        count += 1;
      }
    }
  cookingCount.textContent = `${count}レシピを表示中`;
};

renderCookings("all");

// カテゴリのタブ
const cookingTabs = document.querySelectorAll(".cooking-tab");

// タブを選ぶ: aria-selected と tabindex を付け替え、そのカテゴリで描き直す
const activateTab = (selectedTab) => {
  for (const tab of cookingTabs) {
    tab.setAttribute("aria-selected", "false");
    tab.setAttribute("tabindex", "-1");
  }
  selectedTab.setAttribute("aria-selected", "true");
  selectedTab.setAttribute("tabindex", "0");
  renderCookings(selectedTab.dataset.category);
};

// ←→ キーで、となりのタブへ移って選ぶ
const moveTab = (event) => {
  let index = 0;
  for (let i = 0; i < cookingTabs.length; i++) {
    if (cookingTabs[i] === event.currentTarget) {
      index = i;
    }
  }

  let nextIndex = index;
  if (event.key === "ArrowRight") {
    nextIndex = (index + 1) % cookingTabs.length;
  } else if (event.key === "ArrowLeft") {
    nextIndex = (index + cookingTabs.length - 1) % cookingTabs.length;
  } else {
    return;
  }

  const nextTab = cookingTabs[nextIndex];
  activateTab(nextTab);
  nextTab.focus();
};

for (const tab of cookingTabs) {
  tab.addEventListener("click", (event) => {
    activateTab(event.currentTarget);
  });
  tab.addEventListener("keydown", moveTab);
}
