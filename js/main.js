//used a lot of the other api's to plug and play and try to figure out the complex api along with MDN, tons of stackoverflow and chatgippity
document.querySelector('#enterDog').addEventListener('click', getDogData) //for button

async function getDogData() {
  const dogBreed = document.querySelector('#dogName').value.toLowerCase()//for the user input
  const results = document.querySelector('#results') //where the image and info will go
  const img = document.querySelector('#dogImg') //for image to appear

  results.innerHTML = '<p>Loading...</p>'//the api's take a minute to fetch so this is so there is something in the DOM while it loads
  img.src = ''

  try {
    //fetch all dog breeds from DogAPI (paginated) chatchpt was used for some of this part, the api was weirddd and I couldn't figure out the array was coming back in seperate pages
    let url = 'https://dogapi.dog/api/v2/breeds?page[number]=1&page[size]=25'
    let allBreeds = []

    while (url) {
      const res = await fetch(url)
      const data = await res.json()
      allBreeds.push(...data.data)
      url = data.links.next || null //this while loop is to find all the dog breed info because the array was spread onto different pages
      console.log(data)
    }

    //find the breed user typed
    const found = allBreeds.find(b =>
      b.attributes.name.toLowerCase().includes(dogBreed)
    )

    if (!found) {
      results.innerHTML = `<p>No breed found for "${dogBreed}". Try another name.</p>` //if user input cannot be found on the first API its running through for dog breed info
      return
    }

    const info = found.attributes

    //fetch image using Dog CEO API
    //Dog CEO uses lowercase breed names and dashes for spaces so alot of the images aren't appearing :(
    const breedForImage = info.name.toLowerCase()   
    let imageUrl = ''

    const imageRes = await fetch(`https://dog.ceo/api/breed/${breedForImage}/images/random`)
    const imageData = await imageRes.json()

    if (imageData.status === 'success') {
      imageUrl = imageData.message
      img.src = imageUrl
    } else {
      img.src = 'https://place-puppy.com/puppy/y:200/x:300' // in case the picture doesnt work this will give a random image of doggo
    }

    //display breed info
    results.innerHTML = `
      <h2>${info.name}</h2>
      <p>${info.description || 'No description available.'}</p>
      <p><strong>Life Span:</strong> ${info.life.min} - ${info.life.max} years</p>
      <p><strong>Weight (Male):</strong> ${info.male_weight.min} - ${info.male_weight.max} lbs</p>
      <p><strong>Weight (Female):</strong> ${info.female_weight.min} - ${info.female_weight.max} lbs</p>
    `
  } catch (err) {
    console.error(err)
    results.innerHTML = '<p>Error fetching data. Please try again later.</p>'
  }
}
