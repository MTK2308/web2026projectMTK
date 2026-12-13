
/* =========================================
   BANDSCAPE - NODE.JS EXPRESS SERVER
========================================= */

const express = require("express");
const session = require("express-session");
const bcrypt = require("bcryptjs");

const fs = require("fs");
const path = require("path");

const app = express();

const PORT = process.env.PORT || 3000;

const DATA_FILE = path.join(
    __dirname,
    "data",
    "initialData.json"
);


/* =========================================
   1. SERVER CONFIGURATION
========================================= */

// Trust the cloud proxy when using HTTPS.
app.set("trust proxy", 1);

// Read JSON requests.
app.use(express.json());

// Session configuration.
app.use(
    session({
        secret:
            process.env.SESSION_SECRET ||
            "bandscape-local-development-secret",

        resave: false,
        saveUninitialized: false,

        cookie: {
            httpOnly: true,
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production",
            maxAge: 1000 * 60 * 60 * 2
        }
    })
);


/* =========================================
   2. INITIAL DEFAULT DATA
========================================= */

async function initializeData() {

    // Create data folder if necessary.
    const dataFolder = path.dirname(DATA_FILE);

    if (!fs.existsSync(dataFolder)) {
        fs.mkdirSync(dataFolder, { recursive: true });
    }

    // Check whether initial data already exists.
    let existingData = null;

    if (fs.existsSync(DATA_FILE)) {

        try {
            existingData = JSON.parse(
                fs.readFileSync(DATA_FILE, "utf8")
            );
        } catch (error) {
            console.log("Initial data needs to be created.");
        }

    }

    // Do not replace existing initialized data.
    if (
        existingData &&
        Array.isArray(existingData.users) &&
        Array.isArray(existingData.bands) &&
        Array.isArray(existingData.festivals) &&
        Array.isArray(existingData.events)
    ) {

        console.log("Existing project data loaded.");

        return existingData;
    }


    // Create password hashes for default accounts.
    const adminHash = await bcrypt.hash(
        "BandscapeAdmin2026!",
        10
    );

    const testHash = await bcrypt.hash(
        "BandscapeTest2026!",
        10
    );


    // Default project content.
    const initialData = {

        users: [

            {
                id: 1,
                username: "admin",
                passwordHash: adminHash,
                role: "admin"
            },

            {
                id: 2,
                username: "test",
                passwordHash: testHash,
                role: "test"
            }

        ],


        bands: [

            {
                id: 1,
                name: "DAY6",
                genre: "Pop Rock",
                members: "Sungjin, Young K, Wonpil, Dowoon",
                description: "A Korean band known for emotional songs and powerful live performances.",
                image: "https://placehold.co/600x400/263B48/FFFFFF?text=DAY6"
            },

            {
                id: 2,
                name: "N.Flying",
                genre: "Rock / Pop Rock",
                members: "Seunghyub, Hun, Jaehyun, Hweseung, Dongsung",
                description: "A Korean band combining energetic rock sounds with catchy melodies.",
                image: "https://placehold.co/600x400/344C40/FFFFFF?text=N.Flying"
            },

            {
                id: 3,
                name: "LUCY",
                genre: "Alternative Pop / Rock",
                members: "Yechan, Sangyeop, Wonsang, Gwangil",
                description: "A unique Korean band famous for incorporating violin into its music.",
                image: "https://placehold.co/600x400/51465F/FFFFFF?text=LUCY"
            },

            {
                id: 4,
                name: "ONEWE",
                genre: "Alternative Rock",
                members: "Yonghoon, Kanghyun, Harin, Dongmyeong, Giuk",
                description: "A Korean band with expressive vocals and instrumental sounds.",
                image: "https://placehold.co/600x400/485442/FFFFFF?text=ONEWE"
            },

            {
                id: 5,
                name: "Xdinary Heroes",
                genre: "Hard Rock",
                members: "Gunil, Jungsu, Gaon, O.de, Jun Han, Jooyeon",
                description: "A Korean rock band with a bold and energetic musical style.",
                image: "https://placehold.co/600x400/493A3A/FFFFFF?text=Xdinary+Heroes"
            }

        ],


        festivals: [

            {
                id: 1,
                name: "Grand Mint Festival",
                location: "Seoul",
                date: "TBA",
                category: "Music Festival"
            },

            {
                id: 2,
                name: "Pentaport Rock Festival",
                location: "Incheon",
                date: "TBA",
                category: "Rock Festival"
            },

            {
                id: 3,
                name: "Beautiful Mint Life",
                location: "Seoul",
                date: "TBA",
                category: "Outdoor Festival"
            },

            {
                id: 4,
                name: "Seoul Jazz Festival",
                location: "Seoul",
                date: "TBA",
                category: "Jazz Festival"
            }

        ],


        events: [

            {
                id: 1,
                band: "DAY6",
                title: "Concert Schedule",
                date: "TBA",
                location: "To be announced",
                type: "Concert"
            },

            {
                id: 2,
                band: "N.Flying",
                title: "Festival Appearance",
                date: "TBA",
                location: "To be announced",
                type: "Festival"
            },

            {
                id: 3,
                band: "LUCY",
                title: "Live Performance",
                date: "TBA",
                location: "To be announced",
                type: "Concert"
            }

        ]

    };


    // Save initial data as JSON.
    fs.writeFileSync(
        DATA_FILE,
        JSON.stringify(initialData, null, 4),
        "utf8"
    );

    console.log("Default data initialized successfully.");

    return initialData;

}


/* =========================================
   3. LOAD PROJECT DATA
========================================= */

let projectData;

function getData() {
    return projectData;
}


/* =========================================
   4. SERVE FRONTEND WEBSITE
========================================= */

app.use(express.static(
    path.join(__dirname, "public")
));


/* =========================================
   5. API - HOME
========================================= */

app.get("/api", (req, res) => {

    res.json({
        message: "Welcome to BANDSCAPE API!",
        status: "Server is running"
    });

});


/* =========================================
   6. API - BAND INFORMATION
========================================= */

app.get("/api/bands", (req, res) => {

    res.json(getData().bands);

});


/* =========================================
   7. API - FESTIVAL INFORMATION
========================================= */

app.get("/api/festivals", (req, res) => {

    res.json(getData().festivals);

});


/* =========================================
   8. API - EVENT SCHEDULE
========================================= */

app.get("/api/events", (req, res) => {

    res.json(getData().events);

});


/* =========================================
   9. API - LOGIN
========================================= */

app.post("/api/login", async (req, res) => {

    try {

        const { username, password } = req.body;

        if (!username || !password) {

            return res.status(400).json({
                success: false,
                message: "Please enter your ID and password."
            });

        }

        const user = getData().users.find(
            item => item.username === username
        );

        if (!user) {

            return res.status(401).json({
                success: false,
                message: "Invalid ID or password."
            });

        }

        const passwordCorrect = await bcrypt.compare(
            password,
            user.passwordHash
        );

        if (!passwordCorrect) {

            return res.status(401).json({
                success: false,
                message: "Invalid ID or password."
            });

        }


        // Save login information in session.
        req.session.user = {
            id: user.id,
            username: user.username,
            role: user.role
        };


        res.json({
            success: true,
            message: "Login successful!",

            user: {
                username: user.username,
                role: user.role
            }
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server error."
        });

    }

});


/* =========================================
   10. API - CHECK LOGIN STATUS
========================================= */

app.get("/api/me", (req, res) => {

    if (!req.session.user) {

        return res.status(401).json({
            loggedIn: false
        });

    }

    res.json({
        loggedIn: true,
        user: req.session.user
    });

});


/* =========================================
   11. API - LOGOUT
========================================= */

app.post("/api/logout", (req, res) => {

    req.session.destroy(error => {

        if (error) {

            return res.status(500).json({
                success: false,
                message: "Logout failed."
            });

        }

        res.clearCookie("connect.sid");

        res.json({
            success: true,
            message: "Logged out successfully."
        });

    });

});


/* =========================================
   12. START SERVER
========================================= */

async function startServer() {

    try {

        projectData = await initializeData();

        app.listen(PORT, "0.0.0.0", () => {

            console.log("--------------------------------");
            console.log("BANDSCAPE SERVER STARTED!");
            console.log(`Local URL: http://localhost:${PORT}`);
            console.log("--------------------------------");

        });

    } catch (error) {

        console.error("Failed to start server:", error);

        process.exit(1);

    }

}

startServer();
