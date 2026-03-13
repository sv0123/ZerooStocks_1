const express = require('express');
const cors = require('cors');
const inventoryData = require('./data');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get('/search', (req, res) => {
  try {
    const { q, category, minPrice, maxPrice } = req.query;
    
    let results = [...inventoryData];

    // Case-insensitive name search
    if (q) {
      const lowerQuery = q.toLowerCase();
      results = results.filter(item => item.name.toLowerCase().includes(lowerQuery));
    }

    // Category filter
    if (category) {
      const lowerCategory = category.toLowerCase();
      results = results.filter(item => item.category.toLowerCase() === lowerCategory);
    }

    // Price filters
    if (minPrice) {
      const min = parseFloat(minPrice);
      if (!isNaN(min)) {
        results = results.filter(item => item.price >= min);
      }
    }

    if (maxPrice) {
      const max = parseFloat(maxPrice);
      if (!isNaN(max)) {
        results = results.filter(item => item.price <= max);
      }
    }

    res.json(results);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
