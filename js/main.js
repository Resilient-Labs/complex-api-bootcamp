class SharkAttacksSharkFacts {
    constructor() {
        this.querySharkAttacks();
        this.entrySection = document.querySelector(".entry-section");
        this.entryTemplate = document.querySelector(".entry-template");
    }
    querySharkAttacks() {
        fetch("https://public.opendatasoft.com/api/explore/v2.1/catalog/datasets/global-shark-attack/records?limit=40")
        .then(res => res.json())
        .then(data => {
            this.sharkAttacks = data.results.map(sharkAttack => ({
                name: sharkAttack.species,
                date: sharkAttack.date,
                country: sharkAttack.country,
                injury: sharkAttack.injury
            }));
            this.querySharkFacts();
        })
    }
    querySharkFacts() {
        this.sharkAttacks.forEach(sharkAttack => {
            if (sharkAttack.name === null) return;

            fetch(`https://api.gbif.org/v1/species/search?datasetKey=d7dddbf4-2cf0-4f39-9b2a-bb099caae36c&q=${sharkAttack.name}&limit=1`)
            .then(res => res.json())
            .then(data => {
                const sharkFacts = data.results.find(e => e !== undefined);
                if (sharkFacts !== undefined) {
                    console.log(sharkFacts);
                    let vernacularName = sharkFacts.vernacularNames.find(e => e.language === "eng")?.vernacularName;
                    vernacularName = vernacularName ?? sharkAttack.name;
    
                    const entry = this.entryTemplate.cloneNode(true);
                    entry.classList.remove("entry-template");
                    this.entrySection.append(entry);
    
                    entry.querySelector(".date").innerText = `Date: ${sharkAttack.date}`;
                    entry.querySelector(".country").innerText = `Country: ${sharkAttack.country}`;
                    entry.querySelector(".injury").innerText = `Injury: ${sharkAttack.injury}`;
                    entry.querySelector(".common-name").innerText = `Common Name: ${vernacularName}`;
                    entry.querySelector(".scientific-name").innerText = `Scientific Name: ${sharkFacts.scientificName}`;
                    entry.querySelector(".is-extinct").innerText = `Extinct: ${sharkFacts.extinct}`;
                }
            })
        });
    }
}

const facts = new SharkAttacksSharkFacts;
