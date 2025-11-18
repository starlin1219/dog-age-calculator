// 工具：四捨五入到小數 1 位
const oneDecimal = (n) => Math.round(n * 10) / 10;

// 以儒略年換算（平均年長，含閏年）：365.2425 天
const MS_PER_YEAR = 365.2425 * 24 * 60 * 60 * 1000;

// localStorage key
const STORAGE_KEY = "meili_birth";

// 依 AKC/AVMA 常見指引換算人類年齡
function dogToHumanYears(dogYears) {
  if (dogYears <= 0) return 0;
  if (dogYears <= 1) return dogYears * 15;
  if (dogYears <= 2) return 15 + (dogYears - 1) * 9;
  return 24 + (dogYears - 2) * 5; // 第 3 年起每年 +5
}

function calc() {
  const birthEl = document.getElementById("birth");
  const errorEl = document.getElementById("error");
  const resultEl = document.getElementById("result");

  errorEl.style.display = "none";
  errorEl.textContent = "";

  const val = birthEl.value?.trim();
  if (!val) {
    errorEl.textContent = "請先選擇出生日期。";
    errorEl.style.display = "block";

    resultEl.textContent = "";
    resultEl.style.display = "none";
    return;
  }

  const birth = new Date(val); // yyyy-mm-dd
  const now = new Date();

  // 檢查未來日期或非法日期
  if (isNaN(birth.getTime())) {
    errorEl.textContent = "日期格式不正確，請重新選擇。";
    errorEl.style.display = "block";

    resultEl.textContent = "";
    resultEl.style.display = "none";
    return;
  }
  if (birth > now) {
    errorEl.textContent = "出生日期不可晚於今天。";
    errorEl.style.display = "block";

    resultEl.textContent = "";
    resultEl.style.display = "none";
    return;
  }

  // ✅ 這裡成功計算時，把生日存進 localStorage
  try {
    localStorage.setItem(STORAGE_KEY, val);
  } catch (e) {
    console.warn("無法使用 localStorage：", e);
  }

  // 計算狗齡（年）
  const diffMs = now - birth;
  const dogYearsRaw = diffMs / MS_PER_YEAR;
  const dogYears = oneDecimal(dogYearsRaw);

  // 換算成人類年齡
  const humanYears = oneDecimal(dogToHumanYears(dogYearsRaw));

  // 顯示結果（照題目格式換行）
  resultEl.style.display = "block";
  resultEl.innerHTML =
    `妙麗現在大約 <b>${dogYears}</b> 歲狗年齡，<br>` +
    `換算成人類年齡大約是 <b>${humanYears}</b> 歲。`;
}

// 初始化：讀取 localStorage，有生日就帶入並自動計算一次
function init() {
  const birthEl = document.getElementById("birth");
  const calcBtn = document.getElementById("calc");

  let savedBirth = null;
  try {
    savedBirth = localStorage.getItem(STORAGE_KEY);
  } catch (e) {
    console.warn("無法使用 localStorage：", e);
  }

  // ✅ 沒有預設值：只有在有存過才帶入
  if (savedBirth) {
    birthEl.value = savedBirth;
    // 自動算一次，給使用者「上次的狀態」
    calc();
  }

  // 綁定按鈕
  calcBtn.addEventListener("click", calc);
}

window.addEventListener("DOMContentLoaded", init);
