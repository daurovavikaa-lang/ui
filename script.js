function showMessage(title, text, icon) {
  if (typeof Swal !== "undefined") {
    Swal.fire({
      title: title,
      text: text,
      icon: icon,
      confirmButtonText: "Ок"
    });
  } else {
    alert(title + "\n" + text);
  }
}

let username = "";

const binaryInput = document.getElementById("binaryInput");
const addBinarySymbolButton = document.getElementById("addBinarySymbol");
const clearUsernameButton = document.getElementById("clearUsername");
const usernameText = document.getElementById("usernameText");

addBinarySymbolButton.addEventListener("click", function () {
  const binaryCode = binaryInput.value.trim();

  if (binaryCode.length !== 8) {
    showMessage("Ошибка", "Введите ровно 8 бит.", "error");
    return;
  }

  if (!/^[01]+$/.test(binaryCode)) {
    showMessage("Ошибка", "Можно использовать только 0 и 1.", "error");
    return;
  }

  const decimalCode = parseInt(binaryCode, 2);
  const symbol = String.fromCharCode(decimalCode);

  username += symbol;
  usernameText.textContent = username;
  binaryInput.value = "";
});

clearUsernameButton.addEventListener("click", function () {
  username = "";
  usernameText.textContent = "не введено";
  binaryInput.value = "";
});

let selectedCountry = "";
const selectedCountryText = document.getElementById("selectedCountry");

  const globePoints = [
  { name: "Россия", lat: 61, lng: 90 },
  { name: "США", lat: 39, lng: -98 },
  { name: "Канада", lat: 56, lng: -106 },
  { name: "Мексика", lat: 23, lng: -102 },
  { name: "Бразилия", lat: -14, lng: -51 },
  { name: "Аргентина", lat: -34, lng: -64 },
  { name: "Великобритания", lat: 55, lng: -3 },
  { name: "Франция", lat: 46, lng: 2 },
  { name: "Германия", lat: 51, lng: 10 },
  { name: "Италия", lat: 42, lng: 12 },
  { name: "Испания", lat: 40, lng: -4 },
  { name: "Норвегия", lat: 61, lng: 8 },
  { name: "Швеция", lat: 60, lng: 18 },
  { name: "Турция", lat: 39, lng: 35 },
  { name: "Египет", lat: 26, lng: 30 },
  { name: "Марокко", lat: 32, lng: -6 },
  { name: "ЮАР", lat: -30, lng: 24 },
  { name: "Китай", lat: 35, lng: 104 },
  { name: "Япония", lat: 36, lng: 138 },
  { name: "Южная Корея", lat: 36, lng: 128 },
  { name: "Индия", lat: 21, lng: 78 },
  { name: "Казахстан", lat: 48, lng: 68 },
  { name: "ОАЭ", lat: 24, lng: 54 },
  { name: "Саудовская Аравия", lat: 24, lng: 45 },
  { name: "Индонезия", lat: -2, lng: 118 },
  { name: "Таиланд", lat: 15, lng: 101 },
  { name: "Австралия", lat: -25, lng: 133 },
  { name: "Новая Зеландия", lat: -41, lng: 174 }
];

function initGlobe() {
  const globeElement = document.getElementById("globeViz");

  if (typeof Globe === "undefined") {
    globeElement.innerHTML = "<div class='hint'>Глобус не загрузился. Проверьте подключение к интернету.</div>";
    return;
  }

  const world = Globe()(globeElement)
    .globeImageUrl("https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg")
    .bumpImageUrl("https://unpkg.com/three-globe/example/img/earth-topology.png")
    .backgroundColor("rgba(0,0,0,0)")
    .showAtmosphere(true)
    .atmosphereColor("#8b5cf6")
    .atmosphereAltitude(0.18)
    .pointsData(globePoints)
    .pointLat(function (d) {
      return d.lat;
    })
    .pointLng(function (d) {
      return d.lng;
    })
    .pointAltitude(0.04)
    .pointRadius(0.55)
    .pointColor(function () {
      return "#c4b5fd";
    })
    .pointLabel(function (d) {
      return d.name;
    })
    .onPointClick(function (d) {
      selectedCountry = d.name;
      selectedCountryText.textContent = selectedCountry;
      showMessage("Страна выбрана", selectedCountry, "success");
    });

  world.controls().autoRotate = true;
  world.controls().autoRotateSpeed = 0.9;

  function resizeGlobe() {
    const width = globeElement.clientWidth;
    const height = globeElement.clientHeight;
    world.width(width);
    world.height(height);
  }

  resizeGlobe();
  window.addEventListener("resize", resizeGlobe);
}

initGlobe();

let day = 1;
let month = 1;
let year = 1;

const months = [
  "января",
  "февраля",
  "марта",
  "апреля",
  "мая",
  "июня",
  "июля",
  "августа",
  "сентября",
  "октября",
  "ноября",
  "декабря"
];

const daysInMonths = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

const dateText = document.getElementById("dateText");
const yearText = document.getElementById("yearText");
const nextDayButton = document.getElementById("nextDay");
const jumpTimeButton = document.getElementById("jumpTime");

function updateDateText() {
  dateText.textContent = day + " " + months[month - 1] + " " + year + " года";
  yearText.textContent = year;
}

function isLeapYear(year) {
  return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
}

function addOneDay() {
  day++;

  let maxDays = daysInMonths[month - 1];

  if (month === 2 && isLeapYear(year)) {
    maxDays = 29;
  }

  if (day > maxDays) {
    day = 1;
    month++;
  }

  if (month > 12) {
    month = 1;
    year++;
  }

  updateDateText();
}

nextDayButton.addEventListener("click", function () {
  addOneDay();
});

jumpTimeButton.addEventListener("click", function () {
  const randomDays = Math.floor(Math.random() * 365) + 1;

  for (let i = 0; i < randomDays; i++) {
    addOneDay();
  }
});

updateDateText();

const morseNumbers = {
  ".----": "1",
  "..---": "2",
  "...--": "3",
  "....-": "4",
  ".....": "5",
  "-....": "6",
  "--...": "7",
  "---..": "8",
  "----.": "9",
  "-----": "0"
};

let morseCode = "";
let phoneNumber = "";
let pressStartTime = 0;

const signalButton = document.getElementById("signalButton");
const finishSymbolButton = document.getElementById("finishSymbol");
const clearMorseButton = document.getElementById("clearMorse");
const morseCodeText = document.getElementById("morseCode");
const phoneNumberText = document.getElementById("phoneNumber");

function startSignal() {
  pressStartTime = Date.now();
}

function endSignal() {
  const pressDuration = Date.now() - pressStartTime;

  if (pressDuration < 350) {
    morseCode += ".";
  } else {
    morseCode += "-";
  }

  morseCodeText.textContent = morseCode;
}

signalButton.addEventListener("mousedown", startSignal);
signalButton.addEventListener("mouseup", endSignal);

signalButton.addEventListener("touchstart", function (event) {
  event.preventDefault();
  startSignal();
});

signalButton.addEventListener("touchend", function (event) {
  event.preventDefault();
  endSignal();
});

finishSymbolButton.addEventListener("click", function () {
  if (morseNumbers[morseCode]) {
    phoneNumber += morseNumbers[morseCode];
    phoneNumberText.textContent = phoneNumber;
    morseCode = "";
    morseCodeText.textContent = "не введён";
  } else {
    showMessage("Ошибка", "Такой цифры в Морзе нет.", "error");
    morseCode = "";
    morseCodeText.textContent = "не введён";
  }
});

clearMorseButton.addEventListener("click", function () {
  morseCode = "";
  phoneNumber = "";
  morseCodeText.textContent = "не введён";
  phoneNumberText.textContent = "не введён";
});

const mathPasswordInput = document.getElementById("mathPasswordInput");
const checkMathPasswordButton = document.getElementById("checkMathPassword");
const mathPasswordStatus = document.getElementById("mathPasswordStatus");

let passwordConfirmed = false;

checkMathPasswordButton.addEventListener("click", function () {
  if (selectedCountry === "") {
    mathPasswordStatus.textContent = "выберите страну";
    showMessage("Ошибка", "Сначала выберите страну.", "error");
    return;
  }

  if (phoneNumber.length === 0) {
    mathPasswordStatus.textContent = "введите телефон";
    showMessage("Ошибка", "Сначала введите номер телефона.", "error");
    return;
  }

  const correctPassword = year + selectedCountry.length + phoneNumber.length;
  const userPassword = Number(mathPasswordInput.value);

  if (userPassword === correctPassword) {
    passwordConfirmed = true;
    mathPasswordStatus.textContent = "подтверждён";
    showMessage("Готово", "Пароль подтверждён.", "success");
  } else {
    passwordConfirmed = false;
    mathPasswordStatus.textContent = "неверно";
    showMessage("Ошибка", "Пароль посчитан неверно.", "error");
  }
});

const registerButton = document.getElementById("registerBtn");
const result = document.getElementById("result");

registerButton.addEventListener("click", function () {
  if (username.length < 3) {
    result.textContent = "Введите имя.";
    showMessage("Ошибка", "Имя должно содержать минимум 3 символа.", "error");
    return;
  }

  if (selectedCountry === "") {
    result.textContent = "Выберите страну.";
    showMessage("Ошибка", "Страна не выбрана.", "error");
    return;
  }

  if (year < 2) {
    result.textContent = "Укажите дату рождения.";
    showMessage("Ошибка", "Дата рождения почти не пролистана.", "error");
    return;
  }

  if (phoneNumber.length < 3) {
    result.textContent = "Введите номер телефона.";
    showMessage("Ошибка", "Номер телефона слишком короткий.", "error");
    return;
  }if (!passwordConfirmed) {
    result.textContent = "Проверьте пароль.";
    showMessage("Ошибка", "Пароль не подтверждён.", "error");
    return;
  }

  result.textContent = "Регистрация завершена.";

  if (typeof confetti !== "undefined") {
    confetti({
      particleCount: 160,
      spread: 90,
      origin: { y: 0.6 }
    });
  }

  showMessage("Регистрация завершена", "Все поля заполнены.", "success");
});