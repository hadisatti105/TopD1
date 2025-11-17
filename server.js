// server.js
require('dotenv').config();
const express = require('express');
const fetch = require('node-fetch');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static('public'));

const API_BASE_URL = process.env.API_BASE_URL;
const VENDOR_ID = process.env.VENDOR_ID;
const VENDOR_KEY = process.env.VENDOR_KEY;

app.post('/submit-phone', async (req, res) => {
  const { clientPhone } = req.body;

  if (!clientPhone || !/^\d+$/.test(clientPhone)) {
    return res.status(400).json({ message: 'Invalid phone number.' });
  }

  const url = `${API_BASE_URL}/${VENDOR_ID}/${VENDOR_KEY}/${clientPhone}`;

  try {
    const response = await fetch(url);
    const text = await response.text();
    res.json({ message: `API response: ${text}` });
  } catch (error) {
    console.error('Error calling API:', error);
    res.status(500).json({ message: 'Failed to call API.' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
