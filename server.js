const express = require("express");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();

const app = express();
const port = process.env.PORT || 5000;

// URL API eksternal
const EXTERNAL_API_URL = process.env.ML_API_URL;
const API_TOKEN = process.env.ML_API_TOKEN;

// Allow CORS from any origin for development. In production tighten this.
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("ML Backend is running");
});

app.post("/predict", async (req, res) => {
  try {
    if (!req.body)
      return res.status(400).json({ error: "Missing features in body" });

    const features = {
      input_data: {
        columns: ["ProductID", "StoreID", "Date", "QuantitySold"],
        index: [0],
        data: [[req.body.features[0], req.body.features[1], req.body.features[2], req.body.features[3]]],
      },
      params: {},
    };

    const response = await axios.post(EXTERNAL_API_URL, features, {
      headers: {
        Authorization: `Bearer ${API_TOKEN}`,
        "Content-Type": "application/json",
        "azureml-model-deployment": "pizza-hut-revenue-0-1",
      },
    });
    // console.log("Response from external API:", response.data);
    res.json(response.data);
  } catch (err) {
    console.error("Error calling external API:", err.message);
    res.status(400).json({ error: err.message });
  }
});

app.listen(port, () => {
  // console.log(`ML backend running on http://localhost:${port}`);
  console.log(`ML backend running on port ${port}`);
});
