// https://restcountries.com/#endpoints-name
// https://datahelpdesk.worldbank.org/knowledgebase/articles/898590-country-api-queries
let getInfo = document.querySelector('button').addEventListener('click', getCaptital)
function getCaptital() {
    let getCountryName = document.querySelector('input')
    let countryName = getCountryName.value

    fetch(`https://restcountries.com/v3.1/name/${countryName}`)
        .then(res => res.json())
        .then(data => {
            console.log(data)
            document.querySelector('img').src = data[0].flags.png            
            let commonName = data[0].altSpellings[0]
            console.log(commonName)

            fetch(`https://api.worldbank.org/v2/country/${commonName}?format=json`)
                .then(res => res.json())
                .then(data => {
                    console.log(data)
                    document.querySelector('h3').innerText = `${'Capital: ' + data[1][0].capitalCity}`
                })
                .catch(err => {
                    console.log(`error ${err}`)
                    })
        })
}
