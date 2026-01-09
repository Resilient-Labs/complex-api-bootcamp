//Goal: Use data returned from one api to make a request to another api and display the data returned
//Searching for
//fetch from the rest countries on newApi
//find the path to the currency code
//find the path to the countries code


document.querySelector("#search").addEventListener("click", searchAmount)

function searchAmount(){
   
    const input = document.querySelector("input").value
    const amount = document.querySelector("#amount").value
    const url = `https://restcountries.com/v3.1/name/${input}`

    fetch(url)
    .then(res => res.json())
    .then(data => {
        //console.log(data[0].currencies)
        console.log(Object.keys(data[0].currencies))
        const currency = Object.keys(data[0].currencies)[0]
        console.log(currency)

        const currencyUrl = `https://api.currencylayer.com/convert?from=USD&to=${currency}&amount=${amount}&access_key=7ea7eaf16035295ef5a8791895322470`

        fetch(currencyUrl)
        .then(res => res.json())
        .then(data => {
            console.log(data.result)
           
            document.querySelector('h2').innerText = data.result
            
        })

    })

}







