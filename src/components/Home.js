import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-container">
      <div className="home-content">
        <h1 className="welcome-title">Welcome to Victoria's World!</h1>
        <p className="welcome-subtitle">
          Hi! I'm Victoria Dunn, and I'm 8 years old. I love snowy owls, Harry Potter, and geocaching with rocks!
        </p>
        
        <img 
          src="/images/snowy-owl.jpg" 
          alt="Beautiful snowy owl" 
          className="owl-image"
        />
        
        <div className="quick-links">
          <Link to="/geocaching" className="quick-link-card">
            <h3>🪨 Geocaching Rocks</h3>
            <p>Learn about the fun treasure hunt game where you hide and find painted rocks in nature!</p>
          </Link>
          
          <Link to="/sorting-game" className="quick-link-card">
            <h3>⚡ Harry Potter House Sorting</h3>
            <p>Take a magical quiz to discover which Hogwarts house you belong to!</p>
          </Link>
          
          <Link to="/fun-facts" className="quick-link-card">
            <h3>🎉 Fun Facts</h3>
            <p>Discover amazing facts about owls, Harry Potter, rocks, and other cool things!</p>
          </Link>
          
          <Link to="/about-me" className="quick-link-card">
            <h3>👧 About Me</h3>
            <p>Learn more about Victoria and her favorite hobbies and interests!</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
