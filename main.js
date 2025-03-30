let latestBTCPrice = 0
let dailyChange = 0

async function fetchBPI() {
    try {
        const response = await fetch("https://data-api.coindesk.com/index/cc/v1/latest/tick?market=ccix&instruments=BTC-USD&api_key=e6ab6cdb51df4d3e4bf6d82a77e2a08d81171c43eb69e7b651959894f91d4b84");
        const data = await response.json();

        console.log(data)

        const btcData = data.Data["BTC-USD"]

        dailyChange= btcData.CURRENT_DAY_CHANGE.toFixed(2)

        // Update UI
        document.getElementById("#dailyChanges").innerText = `Daily Change: $${dailyChange}`

        // document.getElementById("gbp-price").innerText = `£${data.bpi}`
        // document.getElementById("eur-price").innerText = `€${data.bpi}`
        // document.getElementById("last-updated").innerText = new Date().toLocaleTimeString()
    // } 
}
catch (error) {
    //     console.error("Error fetching Bitcoin data:", error);
    // }
}
}

// current BTC price
async function fetchBTCPrice() {
    try {
        const response = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd");
        const data = await response.json();

        latestBTCPrice = data.bitcoin.usd

        // updating the price tracker
        document.getElementById("#bitcoinPrice").innerText = `$${latestBTCPrice.toLocaleString()}`;
        
        // updated time
        document.getElementById("#lastUpdated").innerText = new Date().toLocaleTimeString();

        // portfolio value 
        calculatePortfolio();
    } catch (error) {
        // console.error("Error fetching BTC price:", error);
    }
}

// Auto-update BTC price every 60 seconds
setInterval(fetchBTCPrice, 60000);
fetchBTCPrice(); // Fetch immediately when page loads

// Calculate portfolio value based on user input
function calculatePortfolio() {
    let btcHoldings = parseFloat(document.getElementById("btc-input").value);
    
    if (isNaN(btcHoldings) || btcHoldings <= 0) {
        document.getElementById("portfolio-value").innerText = "Portfolio Value: $0.00";
        return;
    }

    let totalValue = btcHoldings * latestBTCPrice;
    document.getElementById("portfolio-value").innerText = `Portfolio Value: $${totalValue.toFixed(2)}`;
}


fetchBTCPrice() //COINGECKO PRICE update every 60secs
setInterval(fetchBTCPrice, 60000)

fetchBPI(); //coindesk daily update every 10secs
setInterval(fetchBPI, 10000);


// Calculate portfolio value based on user input
function portfolio() {
    let btcHoldings = parseFloat(document.getElementById("btc-input").value);
    
    if (isNaN(btcHoldings) || btcHoldings <= 0) {
        document.getElementById("portfolio-value").innerText = "Portfolio Value: $0.00";
        return;
    }

    let totalValue = btcHoldings * latestBTCPrice;
    document.getElementById("portfolio-value").innerText = `Portfolio Value: $${totalValue.toLocaleString()}`;
}

