document.querySelector('.button').addEventListener('click', extinctAnimal)

//API Key for map site, extinct animal site did not require one
const APIKEY = 'AIzaSyAtyl7aplOQmozEiOjQe3T20A_znJYJtAI'
const videoName = document.querySelector('.commonname').innerText

//created a function that is taking in different variables and assigning them the values of different classes in the HTML document
function extinctAnimal() {
    let binomialName = document.querySelector('.binomialname')
    let commonlName = document.querySelector('.commonname')
    let photoOfAnimal = document.querySelector('.photo')
    let description = document.querySelector('.description')
    let location = document.querySelector('.location')
    let wikipedia = document.querySelector('.wikipedia')
    let lastRecord = document.querySelector('.lastRecord')

    fetch('https://extinct-api.herokuapp.com/api/v1/animal/')
        .then(res => res.json())
        .then(data => {
            const animalCommonName = data.data[0].commonName
            let codeURL = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${animalCommonName}&key=${APIKEY}&maxResults=1&type=video`

            fetch(codeURL)
                .then(res => res.json())
                .then(videoData => {
                    console.log(videoData)
                    const videoId = videoData.items[0].id.videoId;
                    document.querySelector('.video').src = `https://www.youtube.com/embed/${videoId}`
                })
                .catch(err => {
                    console.log(`error ${err}`)
                });

            console.log(data)
            document.querySelector('.binomialname').innerHTML = data.data[0].binomialName
            document.querySelector('.commonname').innerHTML = data.data[0].commonName
            document.querySelector('.photo').src = data.data[0].imageSrc
            document.querySelector('.description').innerHTML = data.data[0].shortDesc
            document.querySelector('.location').innerHTML = data.data[0].location
            document.querySelector('.wikipedia').innerHTML = data.data[0].wikiLink
            document.querySelector('.lastRecord').innerHTML = data.data[0].lastRecord
        })
        .catch(err => {
            console.log(`error ${err}`)
        });
}