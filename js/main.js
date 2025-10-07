// Goal: Use data returned from one api to make a request to another api and display the data returned
// User enters GOT character
// listen for on'click
// fetch for the character info (first name, last name) from 1st API

// once information show up, a second api will populate a character's image.


const select = document.getElementById('characters');
    const nameDisplay = document.querySelector('h2');
    const img = document.getElementById('charImg');

    select.addEventListener('change', function() {
      const charName = select.value;

      fetch('https://thronesapi.com/api/v2/Characters')
        .then(function(response) { return response.json(); })
        .then(function(data) {
          for (let i = 0; i < data.length; i++) {
            if (data[i].fullName === charName) {
              nameDisplay.innerText = data[i].fullName;
              img.src = data[i].imageUrl;
            }
          }
          return fetch('https://api.gameofthronesquotes.xyz/v1/characters');
        })
        .then(function(response) { return response.json(); })
        .then(function(data2) {
          console.log(data2);
        })
        .catch(function(err) {
          console.error('Error:', err);
        });
    });
// completed with the help of Angie, Sylvie, chatgpt and MJ















