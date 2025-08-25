import React, { useState } from 'react';

const AboutMe = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would send the data to a server
    console.log('Contact form submitted:', formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    
    // Reset the submitted message after 3 seconds
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="page-container">
      <h1 className="page-title">👧 About Victoria</h1>
      
      <div className="grid-2">
        <div className="card">
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div style={{
              width: '150px',
              height: '150px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #e3f2fd, #bbdefb)',
              margin: '0 auto 1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '4rem',
              border: '4px solid #1976d2'
            }}>
              👧
            </div>
            <h2>Victoria Dunn</h2>
            <p style={{ fontSize: '1.2rem', color: '#666' }}>Age: 8 years old</p>
          </div>
          
          <div style={{ marginBottom: '2rem' }}>
            <h3>Hello there! 👋</h3>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.6' }}>
              Hi, I'm Victoria Dunn! I'm 8 years old and I love snowy owls, Harry Potter, 
              and geocaching with rocks! I created this website to share my favorite things 
              with other kids who love the same stuff I do. I also love video games, art, and reading books.
              and I made something called a closoe It's like a snake dragon!
            </p>
          </div>
        </div>
        
        <div className="card">
          <h3>🌟 My Favorite Things</h3>
          <div style={{ marginBottom: '2rem' }}>
            <h4>🦉 Snowy Owls</h4>
            <p>I think snowy owls are the most beautiful birds in the world! They're so fluffy and white, 
            and they can turn their heads almost all the way around. My favorite snowy owl is Hedwig from Harry Potter!</p>
          </div>
          
          <div style={{ marginBottom: '2rem' }}>
            <h4>⚡ Harry Potter</h4>
            <p>I love reading Harry Potter books and watching the movies! My favorite character is Hermione 
            because she's so smart and brave. I also love the magical creatures and spells!</p>
          </div>
          
          <div style={{ marginBottom: '2rem' }}>
            <h4>🐍 Snakes & Dragons</h4>
            <p>I absolutely love snakes and dragons! They're so cool and mysterious. I think snakes are 
            beautiful with their smooth scales, and dragons are the most amazing magical creatures ever! 
            I love learning about different types of snakes and dragon stories from around the world.</p>
          </div>
          
                     <div style={{ marginBottom: '2rem' }}>
             <h4>🪨 Geocaching with Rocks</h4>
             <p>I love painting rocks and hiding them for other people to find! It's like a treasure hunt 
             where you leave little surprises for strangers. It makes me happy to think about someone 
             finding my painted rocks and smiling!</p>
           </div>
           
           <div>
             <h4>🎮 Gaming</h4>
             <p>I love playing video games! My favorite games are Minecraft and Roblox. In Minecraft, 
             I love building houses, exploring caves, and creating amazing worlds. In Roblox, I enjoy 
             playing different games with my friends and discovering new adventures!</p>
           </div>
        </div>
      </div>
      
      <div className="card">
        <h3>🎨 My Hobbies</h3>
        <div className="grid-3">
          <div style={{ textAlign: 'center', padding: '1rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎨</div>
            <h4>Art & Painting</h4>
            <p>I love to paint and draw, especially owls and magical creatures!</p>
          </div>
          <div style={{ textAlign: 'center', padding: '1rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📚</div>
            <h4>Reading</h4>
            <p>I love reading books, especially fantasy and adventure stories!</p>
          </div>
          <div style={{ textAlign: 'center', padding: '1rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🌳</div>
            <h4>Exploring Nature</h4>
            <p>I love going on walks and exploring the outdoors with my family!</p>
          </div>
          <div style={{ textAlign: 'center', padding: '1rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎮</div>
            <h4>Video Games</h4>
            <p>I love playing Minecraft and Roblox with my friends!</p>
          </div>
          <div style={{ textAlign: 'center', padding: '1rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🧩</div>
            <h4>Games & Puzzles</h4>
            <p>I enjoy playing board games and solving puzzles with my friends and family!</p>
          </div>
          <div style={{ textAlign: 'center', padding: '1rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎵</div>
            <h4>Music</h4>
            <p>I love listening to music and sometimes I like to sing along!</p>
          </div>
          <div style={{ textAlign: 'center', padding: '1rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🐍</div>
            <h4>Snakes & Dragons</h4>
            <p>I love learning about snakes and dragon mythology!</p>
          </div>
          <div style={{ textAlign: 'center', padding: '1rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🐾</div>
            <h4>Animals</h4>
            <p>I love all animals, especially owls, snakes, and dragons!</p>
          </div>
        </div>
      </div>
      
      <div className="card">
        <h3>💌 Say Hello!</h3>
        <p style={{ marginBottom: '2rem' }}>
          Do you love snowy owls, Harry Potter, or geocaching too? I'd love to hear from you! 
          Send me a message and tell me about your favorite things!
        </p>
        
        {submitted && (
          <div style={{
            background: 'linear-gradient(135deg, #e8f5e8, #c8e6c9)',
            border: '2px solid #4caf50',
            borderRadius: '10px',
            padding: '1rem',
            marginBottom: '2rem',
            textAlign: 'center',
            color: '#2e7d32'
          }}>
            <h4>🎉 Thank you for your message!</h4>
            <p>I'll read it soon and maybe write back to you!</p>
          </div>
        )}
        
        <form onSubmit={handleSubmit} style={{ maxWidth: '600px', margin: '0 auto' }}>
          <div style={{ marginBottom: '1.5rem' }}>
            <label htmlFor="name" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
              Your Name:
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              style={{
                width: '100%',
                padding: '0.8rem',
                border: '2px solid #e0e0e0',
                borderRadius: '10px',
                fontSize: '1rem',
                fontFamily: 'inherit'
              }}
              placeholder="What's your name?"
            />
          </div>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
              Your Email (optional):
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              style={{
                width: '100%',
                padding: '0.8rem',
                border: '2px solid #e0e0e0',
                borderRadius: '10px',
                fontSize: '1rem',
                fontFamily: 'inherit'
              }}
              placeholder="your.email@example.com"
            />
          </div>
          
          <div style={{ marginBottom: '2rem' }}>
            <label htmlFor="message" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
              Your Message:
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              required
              rows="5"
              style={{
                width: '100%',
                padding: '0.8rem',
                border: '2px solid #e0e0e0',
                borderRadius: '10px',
                fontSize: '1rem',
                fontFamily: 'inherit',
                resize: 'vertical'
              }}
              placeholder="Tell me about your favorite things! Do you love owls, Harry Potter, or geocaching too?"
            />
          </div>
          
          <button type="submit" className="btn" style={{ width: '100%' }}>
            Send Message to Victoria! 📬
          </button>
        </form>
      </div>
      
      <div className="card">
        <h3>🌟 Fun Facts About Me</h3>
        <div className="grid-2">
          <div>
            <h4>My Favorite Colors</h4>
            <p>Red, black and purple</p>
          </div>
          <div>
            <h4>My Favorite Food</h4>
            <p>Ramen, sushi, and ice cream (but not together!)</p>
          </div>
          <div>
            <h4>My Favorite Season</h4>
            <p>Summer (Because I'm a water girl!)</p>
          </div>
          <div>
            <h4>My Dream Job</h4>
            <p>teacher and part time youtuber!</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutMe;
