const calcSubtotal = (price, months) => price * months;

const calcDiscount = (subtotal, months) => {
  let discount = 0;
  if (months >= 12) {
    discount = subtotal / 5;
  } else if (months >= 6) {
    discount = subtotal / 10;
  }
  return discount;
};

// 料金シミュレーター
let selectedPrice = 1000;
let selectedMonths = 6;
const planButtons = document.querySelectorAll(".sim-plan");
const monthsInput = document.querySelector("#sim-months");
const simSubtotal = document.querySelector("#sim-subtotal");
const simDiscount = document.querySelector("#sim-discount");
const simTotal = document.querySelector("#sim-total");
const simNote = document.querySelector("#sim-note");

// 月数に合わせた割引の案内を返す
const getDiscountNote = (months) => {
  let note = `あと${6 - months}か月で10%引きになります`;
  if (months >= 12) {
    note = "12か月以上のお申し込みで、20%引きになっています";
  } else if (months >= 6) {
    note = "6か月以上のお申し込みで、10%引きになっています";
  }
  return note;
};

// 選んでいる月額と月数で、見積もりを描き直す
const updateSimulator = () => {
  if (selectedMonths < 1 || selectedMonths > 12) {
    simSubtotal.textContent = "—";
    simDiscount.textContent = "—";
    simTotal.textContent = "—";
    simNote.textContent = "月数は 1〜12 で入力してください";
    return;
  }
  const subtotal = calcSubtotal(selectedPrice, selectedMonths);
  const discount = calcDiscount(subtotal, selectedMonths);
  const beforetotal =  subtotal - discount;
  simSubtotal.textContent = `${subtotal.toLocaleString('ja-JP')}円`;
  simDiscount.textContent = `${discount.toLocaleString('ja-JP')}円`;
  simTotal.textContent = `${beforetotal.toLocaleString('ja-JP')}円`;
  simNote.textContent = getDiscountNote(selectedMonths);
};

for (const planButton of planButtons) {
  planButton.addEventListener("click", (event) => {
    const button = event.currentTarget;
    selectedPrice = Number(button.dataset.price);
    for (const other of planButtons) {
      other.setAttribute("aria-pressed", "false");
    }
    button.setAttribute("aria-pressed", "true");
    updateSimulator();
  });
}

monthsInput.addEventListener("input", () => {
  selectedMonths = Number(monthsInput.value);
  updateSimulator();
});

updateSimulator();
