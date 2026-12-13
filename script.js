
/* =========================================
   BANDSCAPE - FRONTEND JAVASCRIPT
   Data comes from Node.js + Express API
========================================= */

let bands = [];
let festivals = [];
let events = [];


/* =========================================
   1. FETCH DATA FROM SERVER
========================================= */

async function loadWebsiteData() {

    try {

        const [bandResponse, festivalResponse, eventResponse] =
            await Promise.all([
                fetch("/api/bands"),
                fetch("/api/festivals"),
                fetch("/api/events")
            ]);

        if (
            !bandResponse.ok ||
            !festivalResponse.ok ||
            !eventResponse.ok
        ) {
            throw new Error("Could not load website data.");
        }

        bands = await bandResponse.json();
        festivals = await festivalResponse.json();
        events = await eventResponse.json();

        displayBands(bands);
        displayFestivals(festivals);
        displaySchedule(events);

        console.log("BANDSCAPE data loaded successfully!");

    } catch (error) {

        console.error(error);

        document.getElementById("bandContainer").innerHTML =
            "<p>Unable to load band information. Please try again.</p>";

    }

}


/* =========================================
   2. DISPLAY BAND CARDS
========================================= */

const bandContainer =
    document.getElementById("bandContainer");


function displayBands(bandList) {

    bandContainer.innerHTML = "";

    if (bandList.length === 0) {

        bandContainer.innerHTML =
            "<p>No bands found.</p>";

        return;
    }

    bandList.forEach(band => {

        const card = document.createElement("div");

        card.className = "band-card";

        card.innerHTML = `

            <div class="band-cover">

                <img
                    src="${band.image}"
                    alt="${band.name}"
                    loading="lazy"
                >

            </div>

            <div class="band-info">

                <h3>${band.name}</h3>

                <p>${band.genre}</p>

                <button
                    class="view-button"
                    data-band-id="${band.id}"
                >
                    Explore Band →
                </button>

            </div>

        `;

        bandContainer.appendChild(card);

    });

}


/* =========================================
   3. BAND DETAILS
========================================= */

bandContainer.addEventListener("click", function(event) {

    const button = event.target.closest("[data-band-id]");

    if (!button) return;

    const bandId = Number(button.dataset.bandId);

    showBandDetails(bandId);

});


function showBandDetails(bandId) {

    const band = bands.find(item => item.id === bandId);

    if (!band) return;

    const bandEvents = events.filter(
        event => event.band === band.name
    );

    const details = document.getElementById("bandDetails");

    details.innerHTML = `

        <p class="eyebrow">BAND INFORMATION</p>

        <h2>${band.name.toUpperCase()}.</h2>

        <p>${band.description}</p>

        <p>
            <strong>Genre:</strong> ${band.genre}
        </p>

        <p>
            <strong>Members:</strong> ${band.members}
        </p>

        <div class="detail-content">

            <div class="detail-panel">

                <h3>📅 SCHEDULE</h3>

                ${
                    bandEvents.length
                    ? bandEvents.map(event => `
                        <div class="event-item">
                            <strong>${event.date}</strong><br>
                            ${event.title}<br>
                            ${event.location}
                        </div>
                    `).join("")
                    : "<p>No schedule information yet.</p>"
                }

            </div>

            <div class="detail-panel">

                <h3>🎸 BAND ACTIVITIES</h3>

                <div class="event-item">
                    Music releases
                </div>

                <div class="event-item">
                    Live performances
                </div>

                <div class="event-item">
                    Official band content
                </div>

            </div>

        </div>

    `;

    document.getElementById("details").scrollIntoView({
        behavior: "smooth"
    });

}


/* =========================================
   4. BAND SEARCH
========================================= */

const searchInput =
    document.getElementById("searchInput");


searchInput.addEventListener("input", function() {

    const keyword = this.value.trim().toLowerCase();

    const filteredBands = bands.filter(band => {

        return (
            band.name.toLowerCase().includes(keyword) ||
            band.genre.toLowerCase().includes(keyword) ||
            band.members.toLowerCase().includes(keyword)
        );

    });

    displayBands(filteredBands);

});


/* =========================================
   5. DISPLAY FESTIVALS
========================================= */

function displayFestivals(festivalList) {

    const container =
        document.getElementById("festivalContainer");

    container.innerHTML = "";

    festivalList.forEach(festival => {

        const card = document.createElement("div");

        card.className = "festival-card";

        card.innerHTML = `

            <p class="eyebrow">${festival.category}</p>

            <h3>${festival.name}</h3>

            <p>
                📍 ${festival.location}
            </p>

            <p class="festival-date">
                📅 ${festival.date}
            </p>

        `;

        container.appendChild(card);

    });

}


/* =========================================
   6. DISPLAY EVENT SCHEDULE
========================================= */

function displaySchedule(eventList) {

    const container =
        document.getElementById("scheduleContainer");

    container.innerHTML = "";

    eventList.forEach(event => {

        const item = document.createElement("div");

        item.className = "schedule-item";

        item.innerHTML = `

            <div class="schedule-date">
                ${event.date}
            </div>

            <div class="schedule-info">

                <h3>
                    ${event.band} - ${event.title}
                </h3>

                <p>
                    ${event.location} | ${event.type}
                </p>

            </div>

        `;

        container.appendChild(item);

    });

}


/* =========================================
   7. START WEBSITE
========================================= */

loadWebsiteData();
