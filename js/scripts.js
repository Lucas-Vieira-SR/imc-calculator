const data = [
  {
    min: 0,
    max: 18.4,
    classification: "Menor que 18,5",
    info: "Magreza",
    obesity: "0",
  },
  {
    min: 18.5,
    max: 24.9,
    classification: "Entre 18,5 e 24,9",
    info: "Normal",
    obesity: "0",
  },
  {
    min: 25,
    max: 29.9,
    classification: "Entre 25,0 e 29,9",
    info: "Sobrepeso",
    obesity: "I",
  },
  {
    min: 30,
    max: 39.9,
    classification: "Entre 30,0 e 39,9",
    info: "Obesidade",
    obesity: "II",
  },
  {
    min: 40,
    max: 99,
    classification: "Maior que 40,0",
    info: "Obesidade grave",
    obesity: "III",
  },
];

/* seleção de elementos */

const imcTable = document.querySelector("#imc-table");

const heightInput = document.querySelector("#height");
const weightInput = document.querySelector("#weight");
const calcBtn = document.querySelector("#calc-btn");
const clearBtn = document.querySelector("#clear-btn");

const imcNumber = document.querySelector("#imc-number span");
const imcInfo = document.querySelector("#imc-info span");

const backBtn = document.querySelector("#back-btn");

const resultContainer = document.querySelector("#result-container");
const calcContainer = document.querySelector("#calc-container");

const themeBtn = document.querySelector("#theme-toggle");

const historyContainer = document.querySelector("#history-container");
const historyList = document.querySelector("#history-list");
const clearHistoryBtn = document.querySelector("#clear-history");

const calculatorTab = document.querySelector(
    '[data-tab="calculator"]'
);

const historyTab = document.querySelector(
    '[data-tab="history"]'
);

/* funçoes */
function createTable(data) {
    data.forEach((item) => {

        const div = document.createElement("div");
        div.classList.add("table-data");

        const classification = document.createElement("p");
        classification.innerText = item.classification;

        const info = document.createElement("p");
        info.innerText = item.info;

        const obesity = document.createElement("p");
        obesity.innerText = item.obesity;

        div.appendChild(classification);
        div.appendChild(info);
        div.appendChild(obesity);

        imcTable.appendChild(div);
    });
}

function cleanInputs() {
    heightInput.value = "";
    weightInput.value = "";
    imcNumber.classList = "";
    imcInfo.classList = "";
}

function validDigits(text) {
    return text.replace(/[^0-9,]/g, "");
}

function calcIMC(height, weight) {
    const imc = (weight / (height * height)).toFixed(1);
    return imc;
}

function showOrHideResult() {
    calcContainer.classList.toggle("hide");
    resultContainer.classList.toggle("hide");
}

function updateThemeButton() {
    themeBtn.innerText =
        document.body.classList.contains("light-theme")
        ? "☀"
        : "◐";
}


function showCalculator() {
    calcContainer.classList.remove("hide");
    resultContainer.classList.add("hide");
    historyContainer.classList.add("hide");

    calculatorTab.classList.add("active");
    historyTab.classList.remove("active");
}

function showHistory() {
    calcContainer.classList.add("hide");
    resultContainer.classList.add("hide");
    historyContainer.classList.remove("hide");

    historyTab.classList.add("active");
    calculatorTab.classList.remove("active");
}

function saveHistory(imc, info) {

    const history =
        JSON.parse(localStorage.getItem("imcHistory")) || [];

    history.unshift({
        imc,
        info,
        date: new Date().toLocaleDateString("pt-BR")
    });

    localStorage.setItem(
        "imcHistory",
        JSON.stringify(history)
    );
}




function renderHistory() {
    const history = JSON.parse(localStorage.getItem("imcHistory")) || [];
    historyList.innerHTML = "";

    if (!history.length) {
        historyList.innerHTML =
            '<p class="history-empty">Nenhum registro encontrado.</p>';
        return;
    }

    history.forEach((item) => {
        const historyItem = document.createElement("div");
        historyItem.classList.add("history-item");

        historyItem.innerHTML = `
            <div>
                <strong>${item.imc}</strong>
                <p>${item.info}</p>
            </div>
            <small>${item.date}</small>
        `;

        historyList.appendChild(historyItem);
    });
}

/* inicializacao */
createTable(data);
renderHistory();


/* eventos */
[heightInput, weightInput].forEach((el) => {
    el.addEventListener("input", (e) => {

        const updatedValue = validDigits(e.target.value);
        e.target.value = updatedValue;
    });
});

calcBtn.addEventListener("click", (e) => {
    e.preventDefault();

    const height = parseFloat(heightInput.value.replace(",", "."));
    const weight = parseFloat(weightInput.value.replace(",", "."));

    if (!height || !weight) {
        alert("Por favor, preencha ambos os campos com valores válidos.");
        return;
    }

    const imc = calcIMC(height, weight); 

    let info;

    data.forEach((item) => {
        if (imc >= item.min && imc <= item.max) {
            info = item.info;
        }
    });

    if (!info) {
        alert("Ocorreu um erro ao calcular o IMC. Por favor, verifique os valores inseridos.");
        return;
    }

    imcNumber.innerText = imc;
    imcInfo.innerText = info;
    saveHistory(imc, info);
    renderHistory();

    switch (info) {
        case "Magreza":
            imcNumber.classList.add("low");
            imcInfo.classList.add("low");
            break;
        case "Normal":
            imcNumber.classList.add("good");
            imcInfo.classList.add("good");
            break;
        case "Sobrepeso":
            imcNumber.classList.add("low");
            imcInfo.classList.add("low");
            break;
        case "Obesidade":
            imcNumber.classList.add("medium");
            imcInfo.classList.add("medium");
            break;
        case "Obesidade grave":
            imcNumber.classList.add("high");
            imcInfo.classList.add("high");
            break;
    }
    

    showOrHideResult();

});



clearBtn.addEventListener("click", (e) => {
    e.preventDefault();
    cleanInputs();
});

backBtn.addEventListener("click", () => {
    showOrHideResult();
    cleanInputs();
});


/* tema */

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
    document.body.classList.add("light-theme");
}

function updateThemeButton() {
    themeBtn.innerText =
        document.body.classList.contains("light-theme")
            ? "☀"
            : "◐";
}

updateThemeButton();

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light-theme");

    const currentTheme =
        document.body.classList.contains("light-theme")
            ? "light"
            : "dark";

    localStorage.setItem("theme", currentTheme);

    updateThemeButton();
});

clearHistoryBtn.addEventListener("click", () => {
    localStorage.removeItem("imcHistory");
    renderHistory();
});

calculatorTab.addEventListener("click", showCalculator);
historyTab.addEventListener("click", showHistory);