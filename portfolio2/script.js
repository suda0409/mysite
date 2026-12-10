const form = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const confirmDialog = document.querySelector("#confirm-dialog");
const dialogClose = document.querySelector("#dialog-close");

// フォームの値を 1 つのオブジェクトにまとめて返す
const getOrder = () => {
  const formData = new FormData(form);
  return {
    ...Object.fromEntries(formData),
  };
};

// 欄の validity から、表示するエラーの文を決める。正しい欄は空文字
const getErrorMessage = (field) => {
  if (field.validity.valueMissing && field.type === "checkbox") {
    return "チェックを入れてください";
  }
  if (field.validity.valueMissing) {
    return "入力してください";
  }
if (field.validity.typeMismatch) {
  return "メールアドレスの形で入力してください";
}
return "";
};

// data-error-for を持つ置き場所すべてに、対応する欄のエラーを書く
const showErrors = () => {
    for (const error of form.querySelectorAll("[data-error-for]")) {
    const field = document.querySelector(`#${error.dataset.errorFor}`);
    error.textContent = getErrorMessage(field);
  }

};

// 申し込み内容をダイアログに書いて、モーダルで開く
const showConfirm = () => {
  confirmDialog.showModal();
};

form.addEventListener("submit", (event) => {
    event.preventDefault();
    showErrors();
  if (!form.checkValidity()) {
    formStatus.textContent = "入力内容を確かめてください";
    return;
  }

  formStatus.textContent = "";
  showConfirm();
});

dialogClose.addEventListener("click", () => {
  confirmDialog.close("cancel");
});
