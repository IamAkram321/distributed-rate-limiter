const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Rate Limiter API Running");
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

app.get("/api/data", (req, res) => {
    res.json({
        message: "API response success"
    });
});