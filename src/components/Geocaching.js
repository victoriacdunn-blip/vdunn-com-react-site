import React from 'react';

const Geocaching = () => {
  return (
    <div className="page-container">
      <h1 className="page-title">🪨 Geocaching Rocks!</h1>
      
      <div className="grid-2">
        <div className="card">
          <h2>What is Geocaching with Rocks?</h2>
          <p>
            Geocaching with rocks is a super fun treasure hunt game! You paint beautiful designs on rocks 
            and hide them in nature for other people to find. It's like leaving little surprises for 
            strangers to discover!
          </p>
          <p>
            When someone finds your rock, they can either keep it, move it to a new hiding spot, or 
            take a picture and share it online. It's a way to spread joy and connect with people 
            you've never met!
          </p>
        </div>
        
        <div className="card">
          <h2>How to Get Started</h2>
          <ol>
            <li><strong>Find smooth rocks:</strong> Look for flat, smooth rocks that are good for painting</li>
            <li><strong>Clean them:</strong> Wash the rocks with soap and water, then let them dry</li>
            <li><strong>Paint your design:</strong> Use acrylic paint or paint markers to create your artwork</li>
            <li><strong>Add a message:</strong> Write something like "Take me home or move me!" on the back</li>
            <li><strong>Seal the paint:</strong> Use clear spray paint or Mod Podge to protect your artwork</li>
            <li><strong>Hide your rock:</strong> Find a safe, public place to hide your rock</li>
          </ol>
        </div>
      </div>
      
      <div className="card">
        <h2>🛡️ Safety Tips for Kids</h2>
        <div className="grid-3">
          <div>
            <h3>Always Ask Permission</h3>
            <p>Make sure you have permission from a grown-up before hiding rocks on private property.</p>
          </div>
          <div>
            <h3>Stay Safe</h3>
            <p>Never hide rocks in dangerous places like busy roads or construction sites.</p>
          </div>
          <div>
            <h3>Be Respectful</h3>
            <p>Don't hide rocks in national parks or protected areas where it's not allowed.</p>
          </div>
          <div>
            <h3>Wash Your Hands</h3>
            <p>Always wash your hands after handling rocks, especially before eating.</p>
          </div>
          <div>
            <h3>Go with Adults</h3>
            <p>Always go geocaching with a parent or trusted adult.</p>
          </div>
          <div>
            <h3>Have Fun!</h3>
            <p>Remember, the most important thing is to have fun and be creative!</p>
          </div>
        </div>
      </div>
      
      <div className="card">
        <h2>🎨 Rock Painting Ideas</h2>
        <div className="grid-3">
          <div>
            <h3>Animals</h3>
            <p>Paint owls, cats, dogs, butterflies, or any animals you love!</p>
          </div>
          <div>
            <h3>Nature</h3>
            <p>Paint flowers, trees, sunsets, or beautiful landscapes.</p>
          </div>
          <div>
            <h3>Characters</h3>
            <p>Paint your favorite cartoon characters or book characters.</p>
          </div>
          <div>
            <h3>Words</h3>
            <p>Paint encouraging words like "Smile", "Hope", or "Love".</p>
          </div>
          <div>
            <h3>Patterns</h3>
            <p>Create fun patterns like polka dots, stripes, or geometric shapes.</p>
          </div>
          <div>
            <h3>Holidays</h3>
            <p>Paint seasonal designs for holidays like Christmas, Halloween, or Easter.</p>
          </div>
        </div>
      </div>
      
      <div className="card">
        <h2>🗺️ Find Geocaches Near You</h2>
        <p>
          You can use apps like Geocaching.com or Rock Painting groups on social media to find 
          rocks hidden by other people in your area!
        </p>
        <div style={{ 
          background: '#f0f8ff', 
          padding: '2rem', 
          borderRadius: '15px', 
          textAlign: 'center',
          border: '2px dashed #1976d2'
        }}>
          <h3>Map Coming Soon!</h3>
          <p>We're working on adding an interactive map to show you where rocks have been hidden in your area!</p>
          <p>For now, check out these websites:</p>
          <div style={{ marginTop: '1rem' }}>
            <a href="https://www.geocaching.com" target="_blank" rel="noopener noreferrer" className="btn">
              Geocaching.com
            </a>
            <a href="https://www.facebook.com/groups/kindnessrocksproject" target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ marginLeft: '1rem' }}>
              Kindness Rocks Project
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Geocaching;
