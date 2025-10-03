const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');
const app = express();
app.use(cors());

app.get('/shorten', async (req, res) => {
  try {
    const url = req.query.url;
    if (!url) return res.status(400).send("Missing URL parameter");
    const response = await fetch(`https://is.gd/create.php?format=simple&url=${url}`);
    const shortLink = await response.text();
    res.send(shortLink);
  } catch (err) {
    res.status(500).send("Error: " + err);
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));