const express = require('express');
const router = express.Router();

// POST a message
router.post('/', (req, res) => {
  const { name, email, message } = req.body;

  // Validate required fields
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields (name, email, message) are required.' });
  }

  // If valid, return status 200
  res.status(200).json({ message: 'Message received successfully.' });
});

module.exports = router;
