const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Display website files from the public folder
app.use(express.static(path.join(__dirname, "public")));

// Test server
app.get("/health", (req, res) => {
    res.send("Malatang Game Server is running!");
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running on port ${PORT}`);
});
