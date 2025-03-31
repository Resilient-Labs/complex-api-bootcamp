document.querySelector('button').addEventListener('click', getCoordinates);

function getCoordinates() {
    const cityName = document.getElementById('city').value
    const countryName = document.getElementById('country').value

    const geoApiKey = '0tHj+S4vc1MB63o6bQVHRw==e2NEFPOhTwG3Em9S'; // Replace with your actual API key
    const geoUrl = `https://api.api-ninjas.com/v1/geocoding?city=${cityName}&country=${countryName}`

    fetch(geoUrl, {
        headers: {
            "X-Api-Key": geoApiKey // Include the API key in the Authorization header inside the fetch parameter
        }
    })
    .then(res => res.json())
    .then(data => {
        console.log(data)
        const latitude = data[0].latitude
        const longitude = data[0].longitude
        getRestaurants(latitude, longitude)
    })
    .catch(err =>{ 
        console.log(`error ${err}`)
    });


}    

function getRestaurants(latitude, longitude) {
        const geoApifyKey = '53800e6a1a134ddc9511446d79c1f039'; // GeoApify API key
        const category = 'catering.restaurants';
        const radius = 5000;

        const geoApifyUrl = `https://api.geoapify.com/v2/places?categories=catering&filter=circle:${longitude},${latitude},${radius}&apiKey=${geoApifyKey}`; 
        

    fetch(geoApifyUrl)
    .then(response => response.json())
    .then(response => {
        console.log(response);
    
        const restaurantList = document.querySelector('#restaurantUl');
        restaurantList.innerHTML = ''; // Clear previous results

        response.features.forEach(restaurant => {   //features is the name of the restaurants array
            const listItem = document.createElement('li');
           
            const name = restaurant.properties.name
            const address = restaurant.properties.address_line2
            const contact = restaurant.properties.contact.phone

            listItem.innerHTML = `<strong>Name:</strong> ${name} <strong>Address:</strong> ${address} <strong>Contact:</strong> ${contact} `;
           
            restaurantList.appendChild(listItem);
        })
    })
    .catch(err =>{ 
        console.log(`error ${err}`)
    });


}    