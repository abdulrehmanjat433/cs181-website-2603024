
// BACK TO TOP BUTTON
const backToTop = document.getElementById("backToTop");

if (backToTop) {
    backToTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// GALLERY
const legendGrid = document.getElementById("legendGrid");
const legendSearch = document.getElementById("legendSearch");
const sportFilter = document.getElementById("sportFilter");
const galleryStatus = document.getElementById("galleryStatus");

let athletes = [];

async function loadAthletes() {
    if (!legendGrid) return;

    try {
        const response = await fetch("data/items.json");

        if (!response.ok) {
            throw new Error("Could not load athlete data.");
        }

        athletes = await response.json();
        displayAthletes(athletes);

    } catch (error) {
        console.error(error);
        legendGrid.textContent = "Unable to load athletes. Please check your data/items.json file.";
    }
}

function displayAthletes(list) {
    if (!legendGrid) return;

    legendGrid.innerHTML = "";

    if (list.length === 0) {
        legendGrid.textContent = "No athletes found.";
        return;
    }

    list.forEach(athlete => {
        const card = document.createElement("article");
        card.className = "legend-card";

        const img = document.createElement("img");
        img.src = athlete.image;
        img.alt = athlete.imageAlt || athlete.name;
        img.loading = "lazy";

        img.onerror = function () {
            img.src = "https://placehold.co/600x400?text=Sports+Legend";
            img.onerror = null;
        };

        const details = document.createElement("div");
        details.className = "legend-card-content";

        const name = document.createElement("h3");
        name.textContent = athlete.name;

        const sport = document.createElement("p");
        sport.textContent = "Sport: " + athlete.sport;

        const country = document.createElement("p");
        country.textContent = "Country: " + athlete.country;

        const description = document.createElement("p");
        description.textContent = athlete.description;

        details.append(name, sport, country, description);
        card.append(img, details);
        legendGrid.appendChild(card);
    });

    if (galleryStatus) {
        galleryStatus.textContent = list.length + " athletes found.";
    }
}

function filterAthletes() {
    const searchText = legendSearch
        ? legendSearch.value.toLowerCase()
        : "";

    const selectedSport = sportFilter
        ? sportFilter.value
        : "all";

    const filtered = athletes.filter(athlete => {
        const matchesSearch =
            athlete.name.toLowerCase().includes(searchText) ||
            athlete.country.toLowerCase().includes(searchText);

        const matchesSport =
            selectedSport === "all" ||
            athlete.sport.toLowerCase() === selectedSport.toLowerCase();

        return matchesSearch && matchesSport;
    });

    displayAthletes(filtered);
}

if (legendSearch) {
    legendSearch.addEventListener("input", filterAthletes);
}

if (sportFilter) {
    sportFilter.addEventListener("change", filterAthletes);
}

loadAthletes();
