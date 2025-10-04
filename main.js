// I found this google translate api in the github issues repo:
// https://github.com/ssut/py-googletrans/issues/268
// Translate a word from any language to english and get it's definition and pronunciation (for English language learners)

// Dictionary API + docs: https://dictionaryapi.com/products/api-collegiate-dictionary
const MERRIAM_WEBSTER_KEY = ""; // ADD KEY

document.querySelector("button").onclick = getTrans;

// Available languages: https://developers.google.com/workspace/admin/directory/v1/languages
const languages = [
  ["", ""],
  ["Amharic", "am"],
  ["Arabic", "ar"],
  ["Basque", "eu"],
  ["Bengali", "bn"],
  ["Portuguese (Brazil)", "pt-BR"],
  ["Bulgarian", "bg"],
  ["Catalan", "ca"],
  ["Cherokee", "chr"],
  ["Croatian", "hr"],
  ["Czech", "cs"],
  ["Danish", "da"],
  ["Dutch", "nl"],
  ["Estonian", "et"],
  ["Filipino", "fil"],
  ["Finnish", "fi"],
  ["French", "fr"],
  ["German", "de"],
  ["Greek", "el"],
  ["Gujarati", "gu"],
  ["Hebrew", "iw"],
  ["Hindi", "hi"],
  ["Hungarian", "hu"],
  ["Icelandic", "is"],
  ["Indonesian", "id"],
  ["Italian", "it"],
  ["Japanese", "ja"],
  ["Kannada", "kn"],
  ["Korean", "ko"],
  ["Latvian", "lv"],
  ["Lithuanian", "lt"],
  ["Malay", "ms"],
  ["Malayalam", "ml"],
  ["Marathi", "mr"],
  ["Norwegian", "no"],
  ["Polish", "pl"],
  ["Portuguese (Portugal)", "pt-PT"],
  ["Romanian", "ro"],
  ["Russian", "ru"],
  ["Serbian", "sr"],
  ["Chinese (PRC)", "zh-CN"],
  ["Slovak", "sk"],
  ["Slovenian", "sl"],
  ["Spanish", "es"],
  ["Swahili", "sw"],
  ["Swedish", "sv"],
  ["Tamil", "ta"],
  ["Telugu", "te"],
  ["Thai", "th"],
  ["Chinese (Taiwan)", "zh-TW"],
  ["Turkish", "tr"],
  ["Urdu", "ur"],
  ["Ukrainian", "uk"],
  ["Vietnamese", "vi"],
  ["Welsh", "cy"],
];

languages.forEach((lang) => {
  const option = document.createElement("option");
  option.innerText = lang[0];
  option.value = lang[1];
  document.querySelector("select").appendChild(option);
});

function getTrans() {
  const originalText = document.querySelector("input").value;
  const sourceLanguage = document.querySelector("select").value;
  console.log(originalText, sourceLanguage);

  const translationURL = `https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=${sourceLanguage}&tl=en&q=${originalText}`;

  fetch(translationURL)
    .then((res) => res.json())
    .then((data) => {
      // Comment out fetch call and use data below for testing to prevent getting rate limited
      //   const data = [["Bye", "en"]];
      const translationText = data[0].toLowerCase();
      console.log("ORIG", originalText, "TRANS", translationText);
      const dictionaryURL = `https://www.dictionaryapi.com/api/v3/references/collegiate/json/${translationText}?key=${MERRIAM_WEBSTER_KEY}`;

      fetch(dictionaryURL)
        .then((res) => res.json())
        .then((obj) => {
          console.log(obj);
          // Comment out fetch call and use obj below for testing to prevent getting rate limited
          // const obj = [
          //   {
          //     meta: {
          //       id: "bye:1",
          //       uuid: "b990326a-aee9-47ff-b2e4-69b893972ccb",
          //       sort: "020521500",
          //       src: "collegiate",
          //       section: "alpha",
          //       stems: ["by", "bye", "byes"],
          //       offensive: false,
          //     },
          //     hom: 1,
          //     hwi: {
          //       hw: "bye",
          //       prs: [
          //         {
          //           mw: "ˈbī",
          //           sound: {
          //             audio: "by000001",
          //             ref: "c",
          //             stat: "1",
          //           },
          //         },
          //       ],
          //     },
          //     fl: "noun",
          //     ins: [
          //       {
          //         il: "plural",
          //         if: "byes",
          //         prs: [
          //           {
          //             mw: "ˈbīz",
          //             sound: {
          //               audio: "by000003",
          //               ref: "c",
          //               stat: "1",
          //             },
          //           },
          //         ],
          //       },
          //     ],
          //     def: [
          //       {
          //         sseq: [
          //           [
          //             [
          //               "sense",
          //               {
          //                 dt: [
          //                   [
          //                     "text",
          //                     "{bc}the position of a participant in a tournament who advances to the next round without playing ",
          //                   ],
          //                   [
          //                     "vis",
          //                     [
          //                       {
          //                         t: "drew a first-round {wi}bye{/wi}",
          //                       },
          //                     ],
          //                   ],
          //                 ],
          //               },
          //             ],
          //           ],
          //         ],
          //       },
          //     ],
          //     et: [["text", "alteration of {et_link|by:2|by:2}"]],
          //     date: "1883",
          //     shortdef: [
          //       "the position of a participant in a tournament who advances to the next round without playing",
          //     ],
          //   },
          // ];
          document.getElementById("container").innerText = translationText;

          // Only include first 3 definitions as the returned list's relevance fades further down
          obj.slice(0, 3).forEach((word) => {
            console.log(word);
            const { shortdef, hwi, fl } = word;
            const firstLetter = translationText[0];
            const audioFile = hwi.prs ? hwi.prs[0].sound.audio : "";
            const audio = `https://media.merriam-webster.com/audio/prons/en/us/mp3/${firstLetter}/${audioFile}.mp3`;
            console.log(audio);
            const section = document.createElement("section");
            section.innerHTML = `
              <p>${hwi.prs ? hwi.prs[0].mw : ""} - <span>${fl}</span></p>
              <p>${shortdef}</p>
            `;
            document.getElementById("container").appendChild(section);
          });
        })
        .catch((err) => console.error(err));
    })
    .catch((err) => console.error(err));
}
