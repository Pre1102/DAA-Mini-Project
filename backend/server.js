const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { findCheapestPrice } = require('./utils/bellmanFord');
const dataset = require('./data/dataset.json');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

// API: Get cities and flights
app.get('/api/data', (req, res) => {
    res.json(dataset);
});

// API: Find cheapest route
app.post('/api/find-route', (req, res) => {
    const { src, dst, k } = req.body;

    if (src === undefined || dst === undefined || k === undefined) {
        return res.status(400).json({ error: "Please provide src, dst, and k" });
    }

    const { cities, flights } = dataset;
    const numCities = cities.length;

    const result = findCheapestPrice(numCities, flights, parseInt(src), parseInt(dst), parseInt(k));

    if (result.cost === -1) {
        return res.json({ cost: -1, path: [], message: "No route found within constraints" });
    }

    res.json(result);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
