const translateButton = document.getElementById('translateButton');

// Add event listener to the button
translateButton.addEventListener('click', translateText);

function translateText() {
  const inputText = document.getElementById('inputText').value;
  
  if (!inputText) {
    alert('Please enter text to translate');
    return;
  }

  //Send Text to API 
  getTranslation(inputText)
    .then(function(translatedText) {
      document.getElementById('translatedText').innerText = `Translation: ${translatedText}`;

      //Send Translated Text to API B (Text-to-Speech)
      return generateSpeech(translatedText);
    })
    .then(function(audioUrl) {
      const playButton = document.getElementById('playAudio');
      playButton.dataset.audioUrl = audioUrl;
      playButton.style.display = 'inline';
    })
    .catch(function(error) {
      console.error('Error:', error);
      alert(error.message || 'An error occurred');
    });
}

// Translation using LibreTranslate (English to Spanish)
function getTranslation(text) {
  return fetch('https://libretranslate.com/translate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': ''//API KEY
    },
    body: JSON.stringify({
      q: text,
      source: 'en',  // Always translate from English
      target: 'es'   // Always translate to Spanish
    })
  })
  .then(function(response) {
    if (!response.ok) {
      return response.json().then(function(err) {
        throw new Error(err.error || 'Translation API Error');
      });
    }
    return response.json();
  })
  .then(function(data) {
    return data.translatedText;
  });
}

// Generate Speech using ElevenLabs (For Spanish language)
function generateSpeech(text) {
  return fetch('https://api.elevenlabs.io/v1/text-to-speech', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer API_KEY'//API KEY
    },
    body: JSON.stringify({
      text: text,
      voice_id: 'YOUR_VOICE_ID',
      language_code: 'es'  // Spanish language code
    })
  })
  .then(function(response) {
    if (!response.ok) {
      return response.json().then(function(err) {
        throw new Error(err.error || 'Text-to-Speech API Error');
      });
    }
    return response.json();
  })
  .then(function(data) {
    return data.audio_url;
  });
}

// Play the generated audio
function playAudio() {
  const audioUrl = document.getElementById('playAudio').dataset.audioUrl;
  const audio = new Audio(audioUrl);
  audio.play();
}