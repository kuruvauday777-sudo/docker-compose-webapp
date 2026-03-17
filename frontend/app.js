const express = require("express");
const bodyParser = require("body-parser");
const axios = require("axios");

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("views"));

app.post("/submit", async (req, res) => {
    try {
        const response = await axios.post("http://backend:5000/process", {
            name: req.body.name
        });
        res.send(`
    <html>
    <head>
        <link rel="stylesheet" href="/style.css">
    </head>
    <body>
        <div class="container">
            <h2>${response.data.message}</h2>
            <a href="/" style="text-decoration:none;">
                <button>Go Back</button>
            </a>
        </div>
    </body>
    </html>
    `);
    } catch (error) {
        res.send("Error connecting to backend");
    }
});

app.listen(3000, () => {
    console.log("Frontend running on port 3000");
});