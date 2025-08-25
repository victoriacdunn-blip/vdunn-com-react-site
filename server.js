const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Fun facts data
const funFacts = [
  "Snowy owls can turn their heads 270 degrees!",
  "Harry Potter's snowy owl Hedwig was played by male owls because female snowy owls have more spots.",
  "Geocaching started in 2000 and now has over 3 million active geocaches worldwide!",
  "The largest geocache ever found was a 20-foot container in Germany.",
  "Snowy owls can fly up to 50 miles per hour!",
  "In Harry Potter, the four Hogwarts houses were founded over 1000 years ago.",
  "Painting rocks for geocaching is called 'rock painting' or 'kindness rocks'.",
  "Snowy owls can see prey from over a mile away!",
  "The first geocache was hidden by Dave Ulmer in Oregon.",
  "Harry Potter's birthday is July 31st, the same as J.K. Rowling's!",
  "Snowy owls are excellent swimmers and can catch fish!",
  "Geocaching is like a worldwide treasure hunt using GPS coordinates.",
  "The Hogwarts motto is 'Draco dormiens nunquam titillandus' which means 'Never tickle a sleeping dragon'.",
  "Some geocaches are hidden underwater!",
  "Snowy owls can live up to 28 years in captivity."
];

// API Routes
app.get('/api/facts', (req, res) => {
  // Return 5 random facts
  const shuffled = funFacts.sort(() => 0.5 - Math.random());
  const selectedFacts = shuffled.slice(0, 5);
  res.json({ facts: selectedFacts });
});

app.get('/api/facts/random', (req, res) => {
  // Return one random fact
  const randomFact = funFacts[Math.floor(Math.random() * funFacts.length)];
  res.json({ fact: randomFact });
});

// Serve static files from React build
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'build')));
  
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'build', 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
