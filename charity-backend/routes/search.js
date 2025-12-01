const express = require('express');
const router = express.Router();

const ITEMS = [
  { id: 1, title: "ספר ילדים", summary: "מצב חדש", category: "books" },
  { id: 2, title: "מעיל לגברים", summary: "כמעט חדש", category: "clothes" },
];

router.get('/search', (req, res) => {
  const query = (req.query.query || "").toLowerCase();
  const category = req.query.category || "all";

  const filtered = ITEMS.filter(item => {
    const matchText =
      item.title.toLowerCase().includes(query) ||
      item.summary.toLowerCase().includes(query);

    const matchCategory =
      category === "all" || item.category === category;

    return matchText && matchCategory;
  });

  res.json({ items: filtered });
});

module.exports = router;
