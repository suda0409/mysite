// 年明けの日時（日本時間の 2027年1月1日 00:00）
const untilAt = new Date("2027-01-01T00:00:00+09:00");

// 年明けの日時を、日本時間で「1月1日(金) 00:00」の形にする書式
const dateTimeFormat = new Intl.DateTimeFormat("ja-JP", {
  timeZone: "Asia/Tokyo",
  month: "long",
  day: "numeric",
  weekday: "short",
  hour: "2-digit",
  minute: "2-digit",
});
const untilAtText = document.querySelector("#until-at");
untilAtText.textContent = `${dateTimeFormat.format(untilAt)} まで`;

// ミリ秒を、日・時間・分に分ける
const splitDuration = (ms) => {
  const totalSeconds = Math.floor(ms / 1000);
  return {
    days: Math.floor(totalSeconds / (60 * 60 * 24)),
    hours: Math.floor(totalSeconds / (60 * 60)) % 24,
    minutes: Math.floor(totalSeconds / 60) % 60,
    seconds: totalSeconds % 60,
  };
};

// 年明けまでのカウントダウン
const cdDays = document.querySelector("#cd-days");
const cdHours = document.querySelector("#cd-hours");
const cdMinutes = document.querySelector("#cd-minutes");
const cdSeconds = document.querySelector("#cd-seconds");
const countdownNote = document.querySelector("#countdown-note");
let countdownTarget = 0;
let countdownTimer = null;

// 残りのミリ秒を、4 つの欄に書く
const renderCountdown = (remaining) => {
  const { days, hours, minutes, seconds } = splitDuration(remaining);
  cdDays.textContent = days;
  cdHours.textContent = hours;
  cdMinutes.textContent = minutes;
  cdSeconds.textContent = seconds;
};

// 今の時刻からの残りを描き、0 以下なら止める
const updateCountdown = () => {
  const remaining = countdownTarget - Date.now();
  if (remaining <= 0) {
    renderCountdown(0);
    countdownNote.textContent = "あけましておめでとうございます！";
    clearInterval(countdownTimer);
    return;
  }
  renderCountdown(remaining);
};

// targetTime（ミリ秒）までのカウントダウンを始める
const startCountdown = (targetTime) => {
  clearInterval(countdownTimer);
  countdownTarget = targetTime;
  countdownNote.textContent = "";
  countdownTimer = setInterval(updateCountdown, 1000);
  updateCountdown();
};

startCountdown(untilAt.getTime());
