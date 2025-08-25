import React, { useState, useEffect } from 'react';

const FunFacts = () => {
  const [facts, setFacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchFacts = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/facts');
      if (!response.ok) {
        throw new Error('Failed to fetch facts');
      }
      const data = await response.json();
      setFacts(data.facts);
      setError(null);
    } catch (err) {
      setError('Oops! Could not load fun facts. Please try again!');
      // Fallback facts if API fails
      setFacts([
        "Snowy owls can turn their heads 270 degrees!",
        "Harry Potter's snowy owl Hedwig was played by male owls because female snowy owls have more spots.",
        "Geocaching started in 2000 and now has over 3 million active geocaches worldwide!",
        "The largest geocache ever found was a 20-foot container in Germany.",
        "Snowy owls can fly up to 50 miles per hour!"
      ]);
    } finally {
      setLoading(false);
    }
  };

  const fetchRandomFact = async () => {
    try {
      const response = await fetch('/api/facts/random');
      if (!response.ok) {
        throw new Error('Failed to fetch random fact');
      }
      const data = await response.json();
      setFacts([data.fact]);
    } catch (err) {
      setError('Could not fetch a new random fact. Try refreshing the page!');
    }
  };

  useEffect(() => {
    fetchFacts();
  }, []);

  if (loading) {
    return (
      <div className="page-container">
        <h1 className="page-title">🎉 Fun Facts!</h1>
        <div className="loading">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <h1 className="page-title">🎉 Fun Facts!</h1>
      
      {error && (
        <div className="card" style={{ 
          background: 'linear-gradient(135deg, #ffebee, #ffcdd2)',
          border: '2px solid #f44336'
        }}>
          <p style={{ color: '#d32f2f', textAlign: 'center' }}>{error}</p>
        </div>
      )}
      
      <div className="card">
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h2>Amazing Facts About Owls, Harry Potter, and More!</h2>
          <p>Click the button below to get more random facts!</p>
          <button onClick={fetchRandomFact} className="btn" style={{ marginRight: '1rem' }}>
            Get Random Fact
          </button>
          <button onClick={fetchFacts} className="btn btn-secondary">
            Get 5 Facts
          </button>
        </div>
      </div>

      <div className="grid-2">
        {facts.map((fact, index) => (
          <div 
            key={index} 
            className="card"
            style={{
              animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
              background: `linear-gradient(135deg, ${getRandomColor(index)}20, ${getRandomColor(index)}40)`,
              border: `2px solid ${getRandomColor(index)}`
            }}
          >
            <div style={{ fontSize: '2rem', marginBottom: '1rem', textAlign: 'center' }}>
              {getRandomEmoji(index)}
            </div>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.6' }}>
              {fact}
            </p>
          </div>
        ))}
      </div>

      <div className="card">
        <h2>📚 Fact Categories</h2>
        <div className="grid-3">
          <div style={{ textAlign: 'center', padding: '1rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🦉</div>
            <h3>Owl Facts</h3>
            <p>Amazing things about snowy owls and other owl species!</p>
          </div>
          <div style={{ textAlign: 'center', padding: '1rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚡</div>
            <h3>Harry Potter</h3>
            <p>Magical facts about the wizarding world and Hogwarts!</p>
          </div>
          <div style={{ textAlign: 'center', padding: '1rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🪨</div>
            <h3>Geocaching</h3>
            <p>Fun facts about treasure hunting and rock painting!</p>
          </div>
        </div>
      </div>

      <div className="card">
        <h2>🎯 Did You Know?</h2>
        <p>
          Facts are like little treasures of knowledge! Every time you learn something new, 
          your brain gets stronger and smarter. That's why it's so much fun to discover 
          new facts about things you love!
        </p>
        <p>
          Victoria loves learning new facts about her favorite things: snowy owls, 
          Harry Potter, and geocaching. What are your favorite things to learn about?
        </p>
      </div>
    </div>
  );
};

// Helper functions for random colors and emojis
const getRandomColor = (index) => {
  const colors = ['#1976d2', '#388e3c', '#f57c00', '#7b1fa2', '#d32f2f', '#1976d2'];
  return colors[index % colors.length];
};

const getRandomEmoji = (index) => {
  const emojis = ['🦉', '⚡', '🪨', '🎉', '🌟', '💫', '✨', '🎊'];
  return emojis[index % emojis.length];
};

export default FunFacts;
