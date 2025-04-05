let button = document.querySelector("button").addEventListener("click", fetchVideo)

function fetchVideo(){
    let search = document.querySelector("input").value
    let url = `https://api.gbif.org/v1/species/search?q=${search}`
    let replacedUrl= url.replaceAll(" ", "%20")
    let proxyUrl = 'https://api.allorigins.win/get?url=' + encodeURIComponent(replacedUrl)
    
    fetch(proxyUrl)
        
        .then(res => res.json())
        .then(data => {
            document.querySelector("iframe").src = ""
            //console.log(data)
            const parsedContents = JSON.parse(data.contents)
            console.log(parsedContents)
            let name = parsedContents.results[0].scientificName
            document.querySelector("h3").innerText = name

            return fetch(`https://abhi-api.vercel.app/api/search/yts?text=${name}`)
            })
            .then(res => res.json())
            .then(data => {
            //console.log(data)
            let embed = data.result.url.replaceAll("watch?v=", "embed/")
            document.querySelector("iframe").src = embed
            //console.log(embed)
        })
    .catch(err => {
        console.log(`error ${err}`)
    })
}