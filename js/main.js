// create variables and set values
let currencyCode = "";
let lastUsdRate = null;
let showInverted = false;

const statusMsg = document.querySelector("#statusMsg");
const result = document.querySelector("#result");
const countryName = document.querySelector("#name");
const flag = document.querySelector("#flag");
const capital = document.querySelector("#capital");
const currencyCodeText = document.querySelector("#currencyCode");
const currencyName = document.querySelector("#currencyName");
const rate = document.querySelector("#rate");

// listen for when form is submitted to fetch data
document.querySelector("#countryForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const input = document.querySelector("#countryInput").value;
    if (!input) {
        statusMsg.textContent = "Please enter a country.";
        result.hidden = true;
        return;
    }

    statusMsg.textContent = "Fetching country info...";
    result.hidden = true;

    const url1 = `https://restcountries.com/v3.1/name/${input}?fields=name,flags,capital,currencies`;

    fetch(url1)
        .then(res => res.json())
        .then(data => {
            const country = data[0];
            const name = country.name.common;
            const cap = country.capital ? country.capital[0] : "—";
            const flagUrl = country.flags.svg || country.flags.png;
            const code = Object.keys(country.currencies)[0];
            const currency = country.currencies[code];

            // paint UI
            countryName.textContent = name;
            capital.textContent = cap;
            flag.src = flagUrl;
            flag.alt = name + " flag";
            currencyCodeText.textContent = code;
            currencyName.textContent = currency.name;
            currencyCode = code;

            // fetch rate
            statusMsg.textContent = "Fetching exchange rate...";
            getRate();

            function getRate() {
                const url2 = `https://open.er-api.com/v6/latest/${currencyCode}`;
                fetch(url2)
                    .then(res => res.json())
                    .then(data => {
                        const usd = data.rates.USD;
                        lastUsdRate = usd;
                        updateRate();
                        result.hidden = false;
                        statusMsg.textContent = "";
                    })
                    .catch(() => {
                        statusMsg.textContent = "Could not fetch exchange rate.";
                    });
            }
        })
        .catch(() => {
            statusMsg.textContent = "Country not found.";
            result.hidden = true;
        });
});

// click to invert: 1 CODE = USD  ↔  1 USD = CODE
rate.style.cursor = "pointer";
rate.title = "Click to toggle conversion";
rate.addEventListener("click", () => {
    if (lastUsdRate === null) return;
    showInverted = !showInverted;
    updateRate();
});

function updateRate() {
    if (lastUsdRate == null || !currencyCode) return;
    if (!showInverted) {
        rate.textContent = `1 ${currencyCode} = ${lastUsdRate} USD`;
    } else {
        const inverse = 1 / lastUsdRate;
        rate.textContent = `1 USD = ${inverse.toFixed(6)} ${currencyCode}`;
    }
}
