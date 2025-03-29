document.querySelector("button").addEventListener("click", getAnime);//run function getAnime on button click

function getAnime() {
    let api1 = "https://api.jikan.moe/v4/random/anime";

    fetch(api1)
        .then(res => res.json())// parse res as json
        .then(data => {
            // console.log(data)
            let animeTitle = data.data.title;
            let api2 = `https://api.jikan.moe/v4/manga?q=${animeTitle}`

            document.querySelector("#animeTitle").innerText = "Title: " + data.data.title;
            document.querySelector("#animeImg").src = data.data.images.jpg.image_url;
            document.querySelector("#animeSummary").innerText = "Anime Details: " + data.data.synopsis;

            return fetch(api2);//fetches second API for mangas
        })
        .then(res => res.json())
        .then(mangaData => {
            // console.log(mangaData)

                document.querySelector("#mangaTitle").innerText = "Title: " + mangaData.data[0].title;
                document.querySelector("#mangaImg").src = mangaData.data[0].images.jpg.image_url;
                document.querySelector("#mangaSummary").innerText = "Manga Summary: " + mangaData.data[0].synopsis;
        })
        .catch(err => {
            console.log(`error ${err}`);
        });
    }