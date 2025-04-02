document.querySelector('button').addEventListener('click',letsGo)

function letsGo(){
    fetch("https://data.nasa.gov/resource/gvk9-iz74.json")
    .then(res => res.json())
    .then(data => {
        const dataInformed = Math.floor(Math.random() * data.length)
        facility = data[dataInformed]
        document.querySelector('#center').innerHTML = facility.center
        document.querySelector('#city').innerHTML = facility.city +','+ facility.state
        let lat = facility.location.latitude
        let lon = facility.location.longitude
            fetch('https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=imperial&appid=')
            .then(res => res.json())
            .then(dataTwo =>{
                console.log(dataTwo)
                let temp = dataTwo.main.temp
                let tempRound = Math.trunc(temp)
                document.querySelector('#temp').innerHTML = '${tempRound}'
            })
    })
}