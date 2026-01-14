const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());

const features = [
  { title: "Fast", description: "Our app is very fast" },
  { title: "Responsive", description: "Works on all devices" },
  { title: "Modern", description: "Beautiful modern UI" }
];

app.get('/', (req, res) => {
  res.send('Backend is running 🚀');
});

app.get('/api/features', (req, res) => {
  res.json(features);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
