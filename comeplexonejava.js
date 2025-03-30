document.querySelector('button').addEventListener('click', getCatFact); //When the user clicks the button on the page, do the function getCatFact(). document.querySelector('button'): Finds the button on the page. .addEventListener('click', getCatFact): Tells the button to "listen" for a click, and when that happens, run the getCatFact() function

// Function to fetch a random cat fact from the API
function getCatFact() {
    const url = 'https://catfact.ninja/fact'; //This defines the function getCatFact, which will fetch a random cat fact from an online API. const url = 'https://catfact.ninja/fact';: This sets the url to the API (a website that gives random cat facts).



// Function to display the cat fact on the page
function displayCatFact(fact) {
    const catFactElement = document.querySelector('h1'); // This function updates the page to show the cat fact inside the <h1> tag.
    catFactElement.innerText = fact; // Update the h1 text with the new cat fact.
}

// This function updates the cat image to display the cat picture with the fact as text on it.
function updateCatImage(fact) {
    const catImageElement = document.querySelector('#catImage'); // document.querySelector('#catImage'): Finds the <img> element on the page (where the cat image is).
    catImageElement.src = `https://cataas.com/cat/says/${encodeURIComponent(fact)}`; // Changes the image source (what the image shows) to the cat image with the fact.
}


    // Fetch the cat fact data
    fetch(url) // fetch(url): This tells the browser, "Go to the URL and get the data."
        .then(response => response.json()) // When the data comes back from the API, this takes that data and converts it into something we can work with (in this case, JSON format).
        .then(data => {
            const fact = data.fact; // Extract the fact from the data. This stores the cat fact inside the fact variable so we can use it later.

            // Display the fact on the page
            displayCatFact(fact);

            // Update the cat image with the fact
            updateCatImage(fact);
        })
        .catch(error => {
            console.error(`Error: ${error}`);
            alert('Oops! Something went wrong, please try again.');
        }); 
}

