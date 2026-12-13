
/* =========================================
   BANDSCAPE - JAVASCRIPT
   Band / Festival / Personal Calendar
========================================= */


/* =========================================
   1. CONCERT EVENTS
========================================= */

// Dates and times should be checked against
// official organizer announcements before publishing.

const events = [

    // DAY6

    {
        id: 1,
        band: "DAY6",
        bandClass: "day6",
        date: "2026-12-18",
        startTime: "19:00",
        title: "2026 DAY6 Special Concert: The Present",
        location: "KSPO DOME",
        city: "Seoul, Korea",
        type: "Concert",
        sourceUrl: "https://nol.yanolja.com/ticket/products/26016335"
    },

    {
        id: 2,
        band: "DAY6",
        bandClass: "day6",
        date: "2026-12-19",
        startTime: "18:00",
        title: "2026 DAY6 Special Concert: The Present",
        location: "KSPO DOME",
        city: "Seoul, Korea",
        type: "Concert",
        sourceUrl: "https://nol.yanolja.com/ticket/products/26016335"
    },

    {
        id: 3,
        band: "DAY6",
        bandClass: "day6",
        date: "2026-12-20",
        startTime: "17:00",
        title: "2026 DAY6 Special Concert: The Present",
        location: "KSPO DOME",
        city: "Seoul, Korea",
        type: "Concert",
        sourceUrl: "https://nol.yanolja.com/ticket/products/26016335"
    },


    // N.FLYING

    {
        id: 4,
        band: "N.Flying",
        bandClass: "nflying",
        date: "2026-12-24",
        startTime: "19:30",
        title: "2026 N.Flying LIVE: Once Upon a Snowball",
        location: "Korea University Hwajeong Gymnasium",
        city: "Seoul, Korea",
        type: "Concert",
        sourceUrl: "https://www.ygfamily.fncent.com/?bid=notice&cat=&m=bbs&uid=66695"
    },

    {
        id: 5,
        band: "N.Flying",
        bandClass: "nflying",
        date: "2026-12-25",
        startTime: "17:00",
        title: "2026 N.Flying LIVE: Once Upon a Snowball",
        location: "Korea University Hwajeong Gymnasium",
        city: "Seoul, Korea",
        type: "Concert",
        sourceUrl: "https://www.ygfamily.fncent.com/?bid=notice&cat=&m=bbs&uid=66695"
    },

    {
        id: 6,
        band: "N.Flying",
        bandClass: "nflying",
        date: "2026-12-26",
        startTime: "16:00",
        title: "2026 N.Flying LIVE: Once Upon a Snowball",
        location: "Korea University Hwajeong Gymnasium",
        city: "Seoul, Korea",
        type: "Concert",
        sourceUrl: "https://www.ygfamily.fncent.com/?bid=notice&cat=&m=bbs&uid=66695"
    },


    // LUCY + N.FLYING

    {
        id: 7,
        band: "LUCY & N.Flying",
        bandClass: "lucy",
        date: "2027-01-16",
        startTime: null,
        title: "2027 First Track #1",
        location: "BEXCO Auditorium",
        city: "Busan, Korea",
        type: "Joint Concert",
        sourceUrl: "https://nfimap.co.kr/"
    },


    // LUCY

    {
        id: 8,
        band: "LUCY",
        bandClass: "lucy",
        date: "2027-01-17",
        startTime: null,
        title: "2027 First Track #1",
        location: "BEXCO Auditorium",
        city: "Busan, Korea",
        type: "Joint Concert",
        sourceUrl: "https://konchin.kr/artists/lucy"
    }

];


/* =========================================
   2. BAND INFORMATION
========================================= */

const bands = [

    {
        id: 1,
        name: "DAY6",
        genre: "Pop Rock",
        members: "Sungjin, Young K, Wonpil, Dowoon",
        description:
            "A Korean band known for emotional songs and powerful live performances.",
        image: "day6.jpg",
        eventIds: [1, 2, 3],
        activities: [
            "Music releases",
            "Official YouTube content",
            "Concert performances"
        ]
    },

    {
        id: 2,
        name: "N.Flying",
        genre: "Rock / Pop Rock",
        members: "Seunghyub, Hun, Jaehyun, Hweseung, Dongsung",
        description:
            "A Korean band combining energetic rock sounds with catchy melodies.",
        image: "nflying.jpg",
        eventIds: [4, 5, 6, 7],
        activities: [
            "New music releases",
            "Band performances",
            "Official fan content"
        ]
    },

    {
        id: 3,
        name: "LUCY",
        genre: "Alternative Pop / Rock",
        members: "Yechan, Sangyeop, Wonsang, Gwangil",
        description:
            "A unique Korean band famous for incorporating violin into their music.",
        image: "lucy.jpg",
        eventIds: [7, 8],
        activities: [
            "New album activities",
            "Festival performances",
            "Official video content"
        ]
    },

    {
        id: 4,
        name: "ONEWE",
        genre: "Alternative Rock",
        members: "Yonghoon, Kanghyun, Harin, Dongmyeong, Giuk",
        description:
            "A talented Korean band with expressive vocals and instrumental sounds.",
        image: "onewe.jpg",
        eventIds: [],
        activities: [
            "Music releases",
            "Live sessions",
            "Band content"
        ]
    },

    {
        id: 5,
        name: "Xdinary Heroes",
        genre: "Hard Rock",
        members: "Gunil, Jungsu, Gaon, O.de, Jun Han, Jooyeon",
        description:
            "A Korean rock band bringing a bold and energetic musical style.",
        image: "xdinary-heroes.jpg",
        eventIds: [],
        activities: [
            "New album releases",
            "Concert performances",
            "Official band content"
        ]
    }

];


/* =========================================
   3. FESTIVAL INFORMATION
========================================= */

// You can add participants and timetable entries
// when the official information becomes available.
//
// Each festival has its own:
// participants
// timetable
// venue
// mapQuery
// officialUrl

const festivals = [

    {
        id: 1,
        name: "Grand Mint Festival",
        location: "Olympic Park, Seoul",
        date: "2027 dates not announced",
        venue: "Olympic Park - confirm 2027 venue details",
        description:
            "A popular Korean music festival featuring various artists and bands.",
        category: "Music Festival",

        mapQuery: "Olympic Park Seoul Korea",

        officialUrl: "https://www.mintpaper.co.kr/",

        participants: [],

        timetable: []
    },

    {
        id: 2,
        name: "Pentaport Rock Festival",
        location: "Songdo, Incheon",
        date: "2027 dates not announced",
        venue: "Songdo Moonlight Festival Park - check official announcement",
        description:
            "A major Korean rock festival featuring Korean and international musicians.",
        category: "Rock Festival",

        mapQuery: "Songdo Moonlight Festival Park Incheon Korea",

        officialUrl: "https://www.pentaport.co.kr/",

        participants: [],

        timetable: []
    },

    {
        id: 3,
        name: "Beautiful Mint Life",
        location: "Seoul, Korea",
        date: "2027 dates not announced",
        venue: "2027 venue not announced",
        description:
            "An outdoor music festival featuring indie, pop and band performances.",
        category: "Outdoor Festival",

        mapQuery: "Beautiful Mint Life music festival Seoul Korea",

        officialUrl: "https://www.mintpaper.co.kr/",

        participants: [],

        timetable: []
    },

    {
        id: 4,
        name: "Seoul Jazz Festival",
        location: "Olympic Park, Seoul",
        date: "2027 dates not announced",
        venue: "Olympic Park - confirm 2027 venue details",
        description:
            "A music festival celebrating jazz and various musical genres.",
        category: "Jazz Festival",

        mapQuery: "Olympic Park Seoul Korea",

        officialUrl: "https://www.seouljazz.co.kr/",

        participants: [],

        timetable: []
    }

];


/* =========================================
   4. PERSONAL SCHEDULE STORAGE
========================================= */

// localStorage saves the user's selected events
// in the current browser.

const STORAGE_KEY = "bandscape_my_schedule";

function getSavedSchedule() {

    try {

        const saved = localStorage.getItem(STORAGE_KEY);

        return saved ? JSON.parse(saved) : [];

    } catch (error) {

        console.error("Could not load saved schedule:", error);

        return [];

    }

}


let mySchedule = getSavedSchedule();


function saveScheduleToStorage() {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(mySchedule)
    );

}


function isEventSaved(eventId) {

    return mySchedule.some(
        item => item.id === Number(eventId)
    );

}


function addEventToMySchedule(eventId) {

    const item = events.find(
        event => event.id === Number(eventId)
    );

    if (!item) return;

    if (isEventSaved(item.id)) {

        alert("This event is already in your schedule.");

        return;

    }

    mySchedule.push(item);

    mySchedule.sort((a, b) =>
        a.date.localeCompare(b.date)
    );

    saveScheduleToStorage();

    displayMySchedule();

    displaySchedule();

    displaySelectedDateEvents();

    renderCalendar();

    alert("Event added to My Schedule!");

}


function removeEventFromMySchedule(eventId) {

    mySchedule = mySchedule.filter(
        item => item.id !== Number(eventId)
    );

    saveScheduleToStorage();

    displayMySchedule();

    displaySchedule();

    displaySelectedDateEvents();

    renderCalendar();

}


/* =========================================
   5. DATE HELPER FUNCTIONS
========================================= */

function parseLocalDate(dateString) {

    const [year, month, day] = dateString
        .split("-")
        .map(Number);

    return new Date(year, month - 1, day);

}


function formatFullDate(dateString) {

    return parseLocalDate(dateString).toLocaleDateString(
        "en-US",
        {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        }
    );

}


function getTodayString() {

    const now = new Date();

    const year = now.getFullYear();

    const month = String(now.getMonth() + 1)
        .padStart(2, "0");

    const day = String(now.getDate())
        .padStart(2, "0");

    return `${year}-${month}-${day}`;

}


function getEventsByDate(dateString) {

    const allEvents = [...events];

    mySchedule.forEach(saved => {

        if (!allEvents.some(item => item.id === saved.id)) {
            allEvents.push(saved);
        }

    });

    return allEvents.filter(item =>
        item.date === dateString
    );

}


function getBandEvents(band) {

    return band.eventIds
        .map(id => events.find(event => event.id === id))
        .filter(Boolean)
        .sort((a, b) =>
            a.date.localeCompare(b.date)
        );

}


/* =========================================
   6. DISPLAY BAND CARDS
========================================= */

const bandContainer =
    document.getElementById("bandContainer");


function displayBands(bandList) {

    if (!bandContainer) return;

    bandContainer.innerHTML = "";

    if (bandList.length === 0) {

        bandContainer.innerHTML = `
            <p class="empty-calendar">
                No bands found. Try another keyword.
            </p>
        `;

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
                    onerror="this.onerror=null; this.src='https://placehold.co/600x400/263B48/FFFFFF?text=Image+Not+Found';"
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


if (bandContainer) {

    bandContainer.addEventListener("click", function(event) {

        const button = event.target.closest("[data-band-id]");

        if (!button) return;

        showBandDetails(Number(button.dataset.bandId));

    });

}


/* =========================================
   7. BAND DETAILS
========================================= */

function createBandScheduleHTML(band) {

    const today = getTodayString();

    const bandEvents = getBandEvents(band)
        .filter(item => item.date >= today);

    if (bandEvents.length === 0) {

        return `
            <p class="empty-calendar">
                No confirmed upcoming events at the moment.
                Check the official artist schedule for updates.
            </p>
        `;

    }

    return bandEvents.map(item => `

        <div class="band-schedule-event">

            <p class="event-date-label">
                🗓 ${formatFullDate(item.date)}
            </p>

            <h4>${item.title}</h4>

            <p>
                🕒 ${
                    item.startTime
                        ? item.startTime + " KST"
                        : "Performance time not announced"
                }
            </p>

            <p>
                📍 ${item.location}, ${item.city}
            </p>

            <p>🎸 ${item.type}</p>

            <button
                class="add-calendar-button ${isEventSaved(item.id) ? "saved" : ""}"
                data-calendar-id="${item.id}"
            >
                ${isEventSaved(item.id) ? "✓ Saved" : "+ Add to Calendar"}
            </button>

        </div>

    `).join("");

}


function showBandDetails(bandId) {

    const band = bands.find(item => item.id === bandId);

    if (!band) return;

    const details = document.getElementById("bandDetails");

    if (!details) return;

    details.innerHTML = `

        <p class="eyebrow">
            BAND INFORMATION / ${band.name}
        </p>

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

                <h3>🗓 Upcoming Schedule</h3>

                ${createBandScheduleHTML(band)}

            </div>

            <div class="detail-panel">

                <h3>🎸 Activities</h3>

                ${band.activities.map(activity => `

                    <div class="event-item">
                        ${activity}
                    </div>

                `).join("")}

            </div>

        </div>

    `;

    document.getElementById("details").scrollIntoView({
        behavior: "smooth"
    });

}


/* =========================================
   8. BAND SEARCH
========================================= */

const searchInput =
    document.getElementById("searchInput");


if (searchInput) {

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

}


/* =========================================
   9. FESTIVAL CARDS
========================================= */

const festivalContainer =
    document.getElementById("festivalContainer");


function displayFestivals() {

    if (!festivalContainer) return;

    festivalContainer.innerHTML = "";

    festivals.forEach(festival => {

        const card = document.createElement("div");

        card.className = "festival-card";

        card.dataset.festivalId = festival.id;

        card.innerHTML = `

            <p class="eyebrow">
                ${festival.category}
            </p>

            <h3>${festival.name}</h3>

            <p>${festival.description}</p>

            <p>📍 ${festival.location}</p>

            <p class="festival-date">
                📅 ${festival.date}
            </p>

            <button
                type="button"
                class="festival-select-button"
                data-festival-id="${festival.id}"
            >
                Explore Festival →
            </button>

        `;

        festivalContainer.appendChild(card);

    });

}


/* =========================================
   10. FESTIVAL DETAILS
========================================= */

const festivalDetails =
    document.getElementById("festivalDetails");


function displayFestivalDetails(festivalId) {

    const festival = festivals.find(
        item => item.id === Number(festivalId)
    );

    if (!festival || !festivalDetails) return;


    // PARTICIPANTS

    let participantHTML;

    if (festival.participants.length === 0) {

        participantHTML = `
            <p class="not-announced">
                Artist lineup has not been announced yet.
                Check the official festival website for updates.
            </p>
        `;

    } else {

        participantHTML = `

            <div class="participant-list">

                ${festival.participants.map(artist => `

                    <span class="participant-tag">
                        ${artist}
                    </span>

                `).join("")}

            </div>

        `;

    }


    // TIMETABLE

    let timetableHTML;

    if (festival.timetable.length === 0) {

        timetableHTML = `
            <p class="not-announced">
                The performance timetable has not been announced yet.
            </p>
        `;

    } else {

        const sortedTimetable = [...festival.timetable].sort(
            (a, b) => a.time.localeCompare(b.time)
        );

        timetableHTML = sortedTimetable.map(item => `

            <div class="timetable-item">

                <span class="timetable-time">
                    ${item.time}
                </span>

                <div>
                    <strong>${item.artist}</strong>

                    <span class="timetable-stage">
                        ${item.stage || "Stage TBA"}
                    </span>
                </div>

            </div>

        `).join("");

    }


    // MAP

    const mapQuery = encodeURIComponent(festival.mapQuery);

    const mapEmbedURL =
        `https://maps.google.com/maps?q=${mapQuery}&output=embed`;

    const mapOpenURL =
        `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;


    festivalDetails.innerHTML = `

        <div class="festival-detail-header">

            <div>
                <p class="eyebrow">
                    FESTIVAL INFORMATION / ${festival.category}
                </p>

                <h3>${festival.name}</h3>

                <p>${festival.description}</p>

                <p>
                    📅 ${festival.date}
                </p>

                <p>
                    📍 ${festival.venue}
                </p>
            </div>

            <span class="festival-status">
                FESTIVAL DETAILS
            </span>

        </div>


        <div class="festival-detail-grid">


            <!-- PARTICIPANTS -->

            <div class="festival-info-panel">

                <h4>🎤 PARTICIPANTS</h4>

                ${participantHTML}

            </div>


            <!-- TIMETABLE -->

            <div class="festival-info-panel">

                <h4>🕒 PERFORMANCE TIMETABLE</h4>

                ${timetableHTML}

            </div>


            <!-- MAP -->

            <div class="festival-info-panel festival-map-panel">

                <h4>📍 FESTIVAL LOCATION</h4>

                <p>
                    ${festival.location}
                </p>

                <iframe
                    class="festival-map"
                    src="${mapEmbedURL}"
                    loading="lazy"
                    referrerpolicy="no-referrer-when-downgrade"
                    title="${festival.name} map">
                </iframe>

                <a
                    class="map-link"
                    href="${mapOpenURL}"
                    target="_blank"
                    rel="noopener noreferrer">
                    Open in Google Maps ↗
                </a>

            </div>

        </div>


        <a
            class="festival-official-link"
            href="${festival.officialUrl}"
            target="_blank"
            rel="noopener noreferrer">
            Official Festival Website ↗
        </a>

    `;


    // Highlight selected festival card

    document.querySelectorAll(".festival-card").forEach(card => {

        card.classList.remove("active");

        if (Number(card.dataset.festivalId) === Number(festivalId)) {
            card.classList.add("active");
        }

    });


    festivalDetails.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


if (festivalContainer) {

    festivalContainer.addEventListener("click", function(event) {

        const button = event.target.closest("[data-festival-id]");

        if (!button) return;

        displayFestivalDetails(button.dataset.festivalId);

    });

}


/* =========================================
   11. CALENDAR ELEMENTS
========================================= */

const calendarDays =
    document.getElementById("calendarDays");

const calendarMonthYear =
    document.getElementById("calendarMonthYear");

const selectedDateTitle =
    document.getElementById("selectedDateTitle");

const selectedEventCount =
    document.getElementById("selectedEventCount");

const selectedDateEvents =
    document.getElementById("selectedDateEvents");

const today = getTodayString();

let currentMonth = parseLocalDate(today);

currentMonth.setDate(1);

let selectedDate = today;


/* =========================================
   12. GENERATE CALENDAR
========================================= */

function renderCalendar() {

    if (!calendarDays) return;

    const year = currentMonth.getFullYear();

    const month = currentMonth.getMonth();

    const firstDay = new Date(year, month, 1);

    const lastDay = new Date(year, month + 1, 0);

    const startingDay = firstDay.getDay();

    const totalDays = lastDay.getDate();

    calendarMonthYear.textContent =
        currentMonth.toLocaleDateString(
            "en-US",
            {
                month: "long",
                year: "numeric"
            }
        );

    calendarDays.innerHTML = "";


    // Previous month dates

    const previousMonthLastDay =
        new Date(year, month, 0).getDate();

    for (let i = startingDay - 1; i >= 0; i--) {

        const date = new Date(
            year,
            month - 1,
            previousMonthLastDay - i
        );

        createCalendarDay(date, true);

    }


    // Current month dates

    for (let day = 1; day <= totalDays; day++) {

        const date = new Date(year, month, day);

        createCalendarDay(date, false);

    }


    // Next month dates

    const remainingCells =
        42 - calendarDays.children.length;

    for (let day = 1; day <= remainingCells; day++) {

        const date = new Date(year, month + 1, day);

        createCalendarDay(date, true);

    }

}


/* =========================================
   13. CREATE CALENDAR DATE
========================================= */

function createCalendarDay(date, isOtherMonth) {

    const year = date.getFullYear();

    const month = String(date.getMonth() + 1)
        .padStart(2, "0");

    const day = String(date.getDate())
        .padStart(2, "0");

    const dateString = `${year}-${month}-${day}`;

    const dayEvents = getEventsByDate(dateString);

    const button = document.createElement("button");

    button.type = "button";

    button.className = "calendar-day";

    button.dataset.date = dateString;

    if (isOtherMonth) {
        button.classList.add("other-month");
    }

    if (dateString === today) {
        button.classList.add("today");
    }

    if (dateString === selectedDate) {
        button.classList.add("selected");
    }

    const eventHTML = dayEvents
        .slice(0, 2)
        .map(item => `

            <span class="calendar-event-dot ${item.bandClass}">
                ${item.band}
            </span>

        `).join("");

    const moreHTML = dayEvents.length > 2
        ? `<p class="more-events">+${dayEvents.length - 2} more</p>`
        : "";

    button.innerHTML = `

        <span class="day-number">
            ${date.getDate()}
        </span>

        ${eventHTML}

        ${moreHTML}

    `;

    calendarDays.appendChild(button);

}


/* =========================================
   14. CALENDAR DATE CLICK
========================================= */

if (calendarDays) {

    calendarDays.addEventListener("click", function(event) {

        const dateButton =
            event.target.closest(".calendar-day");

        if (!dateButton) return;

        selectedDate = dateButton.dataset.date;

        const clickedDate =
            parseLocalDate(selectedDate);

        currentMonth = new Date(
            clickedDate.getFullYear(),
            clickedDate.getMonth(),
            1
        );

        renderCalendar();

        displaySelectedDateEvents();

    });

}


/* =========================================
   15. EVENT CARD
========================================= */

function createEventCard(item, showRemoveButton = false) {

    const date = parseLocalDate(item.date);

    const month = date.toLocaleDateString(
        "en-US",
        { month: "short" }
    ).toUpperCase();

    const day = date.getDate();

    const saved = isEventSaved(item.id);

    return `

        <div class="calendar-event-card">

            <div class="schedule-date">
                <strong>${day}</strong>
                <span>${month}</span>
            </div>

            <div class="schedule-info">

                <span class="event-type">
                    ${item.type}
                </span>

                <h3>${item.title}</h3>

                <p>
                    🕒 ${
                        item.startTime
                            ? item.startTime + " KST"
                            : "Time not announced"
                    }
                </p>

                <p>
                    📍 ${item.location}, ${item.city}
                </p>

                <span class="event-band ${item.bandClass}">
                    ${item.band}
                </span>

            </div>

            ${
                showRemoveButton
                    ? `
                        <button
                            class="remove-schedule-button"
                            data-remove-id="${item.id}">
                            Remove
                        </button>
                    `
                    : `
                        <button
                            class="add-calendar-button ${saved ? "saved" : ""}"
                            data-calendar-id="${item.id}">
                            ${saved ? "✓ Saved" : "+ Add to Calendar"}
                        </button>
                    `
            }

        </div>

    `;

}


/* =========================================
   16. DISPLAY SELECTED DATE EVENTS
========================================= */

function displaySelectedDateEvents() {

    if (!selectedDateEvents) return;

    const dayEvents = getEventsByDate(selectedDate);

    selectedDateTitle.textContent =
        formatFullDate(selectedDate);

    selectedEventCount.textContent =
        `${dayEvents.length} EVENT${dayEvents.length !== 1 ? "S" : ""}`;

    if (dayEvents.length === 0) {

        selectedDateEvents.innerHTML = `

            <p class="empty-calendar">
                No scheduled events for this day.
                Enjoy your free time! 🎧
            </p>

        `;

        return;

    }

    selectedDateEvents.innerHTML =
        dayEvents.map(item => createEventCard(item)).join("");

}


/* =========================================
   17. DISPLAY MY SCHEDULE
========================================= */

const myScheduleContainer =
    document.getElementById("myScheduleContainer");


function displayMySchedule() {

    if (!myScheduleContainer) return;

    if (mySchedule.length === 0) {

        myScheduleContainer.innerHTML = `

            <p class="empty-calendar">
                You have not saved any events yet.
                Click "Add to Calendar" to create your personal schedule.
            </p>

        `;

        return;

    }

    const sortedSchedule = [...mySchedule].sort(
        (a, b) => a.date.localeCompare(b.date)
    );

    myScheduleContainer.innerHTML =
        sortedSchedule.map(item =>
            createEventCard(item, true)
        ).join("");

}


if (myScheduleContainer) {

    myScheduleContainer.addEventListener("click", function(event) {

        const removeButton =
            event.target.closest("[data-remove-id]");

        if (!removeButton) return;

        const eventId = Number(removeButton.dataset.removeId);

        removeEventFromMySchedule(eventId);

    });

}


/* =========================================
   18. MONTH NAVIGATION
========================================= */

const previousMonthButton =
    document.getElementById("prevMonth");

const nextMonthButton =
    document.getElementById("nextMonth");

const todayButton =
    document.getElementById("todayButton");


if (previousMonthButton) {

    previousMonthButton.addEventListener("click", function() {

        currentMonth.setMonth(
            currentMonth.getMonth() - 1
        );

        renderCalendar();

    });

}


if (nextMonthButton) {

    nextMonthButton.addEventListener("click", function() {

        currentMonth.setMonth(
            currentMonth.getMonth() + 1
        );

        renderCalendar();

    });

}


if (todayButton) {

    todayButton.addEventListener("click", function() {

        currentMonth = parseLocalDate(today);

        currentMonth.setDate(1);

        selectedDate = today;

        renderCalendar();

        displaySelectedDateEvents();

    });

}


/* =========================================
   19. UPCOMING EVENTS
========================================= */

const scheduleContainer =
    document.getElementById("scheduleContainer");


function displaySchedule() {

    if (!scheduleContainer) return;

    const upcomingEvents = events
        .filter(item => item.date >= getTodayString())
        .sort((a, b) =>
            a.date.localeCompare(b.date)
        );

    if (upcomingEvents.length === 0) {

        scheduleContainer.innerHTML = `

            <p class="empty-calendar">
                No upcoming confirmed concerts at the moment.
                Check back later!
            </p>

        `;

        return;

    }

    scheduleContainer.innerHTML =
        upcomingEvents.map(item => createEventCard(item)).join("");

}


/* =========================================
   20. ADD TO PERSONAL CALENDAR
========================================= */

// Clicking Add to Calendar:
// 1. Saves the event in localStorage.
// 2. Displays the event in My Schedule.
// 3. Downloads an .ics file.

function downloadCalendarEvent(eventId) {

    const item = events.find(
        event => event.id === Number(eventId)
    );

    if (!item) return;

    const datePart = item.date.replaceAll("-", "");

    let dateSettings = "";

    if (item.startTime) {

        const localDateTime = new Date(
            `${item.date}T${item.startTime}:00+09:00`
        );

        // This uses a two-hour placeholder duration.
        // Change it if the organizer publishes an official end time.

        const endDateTime = new Date(
            localDateTime.getTime() + 2 * 60 * 60 * 1000
        );

        function formatUTC(date) {

            return date.toISOString()
                .replace(/[-:]/g, "")
                .replace(/\.\d{3}/, "");

        }

        dateSettings =
            `DTSTART:${formatUTC(localDateTime)}\r\n` +
            `DTEND:${formatUTC(endDateTime)}`;

    } else {

        const nextDay = new Date(
            parseLocalDate(item.date)
        );

        nextDay.setDate(nextDay.getDate() + 1);

        const nextDayString = [
            nextDay.getFullYear(),
            String(nextDay.getMonth() + 1).padStart(2, "0"),
            String(nextDay.getDate()).padStart(2, "0")
        ].join("");

        dateSettings =
            `DTSTART;VALUE=DATE:${datePart}\r\n` +
            `DTEND;VALUE=DATE:${nextDayString}`;

    }


    function escapeICS(text) {

        return String(text)
            .replace(/\\/g, "\\\\")
            .replace(/\n/g, "\\n")
            .replace(/,/g, "\\,")
            .replace(/;/g, "\\;");

    }


    const icsContent = [

        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//BANDSCAPE//Music Calendar//EN",
        "CALSCALE:GREGORIAN",
        "BEGIN:VEVENT",

        `UID:bandscape-${item.id}-${item.date}@bandscape.local`,

        `DTSTAMP:${new Date().toISOString()
            .replace(/[-:]/g, "")
            .replace(/\.\d{3}/, "")}`,

        dateSettings,

        `SUMMARY:${escapeICS(item.band + " - " + item.title)}`,

        `LOCATION:${escapeICS(item.location + ", " + item.city)}`,

        `DESCRIPTION:${escapeICS(
            item.type + " | BANDSCAPE concert reminder"
        )}`,

        "END:VEVENT",
        "END:VCALENDAR"

    ].join("\r\n");


    const blob = new Blob(
        [icsContent],
        { type: "text/calendar;charset=utf-8" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download =
        `BANDSCAPE-${item.band.replace(/[^a-z0-9]/gi, "-")}-${item.date}.ics`;

    document.body.appendChild(link);

    link.click();

    link.remove();

    // Delay revoking the temporary file URL.

    setTimeout(() => {
        URL.revokeObjectURL(url);
    }, 1000);

}


/* =========================================
   21. ADD TO CALENDAR BUTTON CLICK
========================================= */

document.addEventListener("click", function(event) {

    const button =
        event.target.closest("[data-calendar-id]");

    if (!button) return;

    const eventId = Number(button.dataset.calendarId);

    // First save to the website's My Schedule.

    if (!isEventSaved(eventId)) {

        addEventToMySchedule(eventId);

    } else {

        alert("This event is already saved in My Schedule.");

    }

    // Then download the external calendar file.

    downloadCalendarEvent(eventId);

});


/* =========================================
   22. INITIALIZE WEBSITE
========================================= */

function initializeWebsite() {

    displayBands(bands);

    displayFestivals();

    renderCalendar();

    displaySelectedDateEvents();

    displayMySchedule();

    displaySchedule();

    console.log("BANDSCAPE website is ready!");

}


initializeWebsite();


async function loadInitialData() {
    try {
        const response = await fetch("/api/default-data");

        if (!response.ok) {
            throw new Error("Could not load initial data");
        }

        const data = await response.json();

        console.log("Initial server data:", data);

        // You can use this data to display
        // bands and festivals on your website.
        window.initialProjectData = data;

    } catch (error) {
        console.error("Data loading error:", error);
    }
}

loadInitialData();
