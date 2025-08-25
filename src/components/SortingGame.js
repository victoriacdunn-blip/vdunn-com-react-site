import React, { useState } from 'react';

const SortingGame = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [house, setHouse] = useState(null);

  const questions = [
    {
      question: "What's your favorite color?",
      options: [
        { text: "Red", house: "gryffindor" },
        { text: "Green", house: "slytherin" },
        { text: "Blue", house: "ravenclaw" },
        { text: "Yellow", house: "hufflepuff" }
      ]
    },
    {
      question: "What would you do if you found a lost pet?",
      options: [
        { text: "Bravely search for its owner", house: "gryffindor" },
        { text: "Keep it if no one claims it", house: "slytherin" },
        { text: "Research how to care for it properly", house: "ravenclaw" },
        { text: "Take it to a shelter to help it", house: "hufflepuff" }
      ]
    },
    {
      question: "What's your favorite subject in school?",
      options: [
        { text: "Physical Education", house: "gryffindor" },
        { text: "Science", house: "slytherin" },
        { text: "Reading/Literature", house: "ravenclaw" },
        { text: "Art", house: "hufflepuff" }
      ]
    },
    {
      question: "What would you do if someone was being mean to your friend?",
      options: [
        { text: "Stand up to them immediately", house: "gryffindor" },
        { text: "Find a clever way to get back at them", house: "slytherin" },
        { text: "Try to understand why they're being mean", house: "ravenclaw" },
        { text: "Be extra nice to your friend to cheer them up", house: "hufflepuff" }
      ]
    },
    {
      question: "What's your dream job when you grow up?",
      options: [
        { text: "Police officer or firefighter", house: "gryffindor" },
        { text: "Business owner or leader", house: "slytherin" },
        { text: "Scientist or teacher", house: "ravenclaw" },
        { text: "Doctor or nurse", house: "hufflepuff" }
      ]
    },
    {
      question: "What's your favorite type of weather?",
      options: [
        { text: "Stormy and dramatic", house: "gryffindor" },
        { text: "Mysterious and foggy", house: "slytherin" },
        { text: "Clear and bright", house: "ravenclaw" },
        { text: "Warm and sunny", house: "hufflepuff" }
      ]
    },
    {
      question: "How do you prefer to solve problems?",
      options: [
        { text: "Jump in and figure it out as I go", house: "gryffindor" },
        { text: "Find the most efficient solution", house: "slytherin" },
        { text: "Research and think it through carefully", house: "ravenclaw" },
        { text: "Ask for help from friends", house: "hufflepuff" }
      ]
    },
    {
      question: "What's your favorite type of book?",
      options: [
        { text: "Adventure and action stories", house: "gryffindor" },
        { text: "Mystery and suspense", house: "slytherin" },
        { text: "Educational and informative", house: "ravenclaw" },
        { text: "Heartwarming friendship stories", house: "hufflepuff" }
      ]
    },
    {
      question: "What would you do if you won a big prize?",
      options: [
        { text: "Share it with everyone I know", house: "gryffindor" },
        { text: "Use it to achieve my goals", house: "slytherin" },
        { text: "Invest it wisely for the future", house: "ravenclaw" },
        { text: "Give most of it to charity", house: "hufflepuff" }
      ]
    },
    {
      question: "What's your favorite animal?",
      options: [
        { text: "Lion", house: "gryffindor" },
        { text: "Snake", house: "slytherin" },
        { text: "Eagle", house: "ravenclaw" },
        { text: "Badger", house: "hufflepuff" }
      ]
    },
    {
      question: "How do you feel about rules?",
      options: [
        { text: "I break them if they're unfair", house: "gryffindor" },
        { text: "I follow them when it benefits me", house: "slytherin" },
        { text: "I study them to understand why they exist", house: "ravenclaw" },
        { text: "I follow them because they help everyone", house: "hufflepuff" }
      ]
    },
    {
      question: "What's your favorite way to spend free time?",
      options: [
        { text: "Playing sports or games", house: "gryffindor" },
        { text: "Planning and organizing things", house: "slytherin" },
        { text: "Reading or learning new things", house: "ravenclaw" },
        { text: "Hanging out with friends", house: "hufflepuff" }
      ]
    },
    {
      question: "What would you do if you saw someone cheating on a test?",
      options: [
        { text: "Confront them immediately", house: "gryffindor" },
        { text: "Use it as leverage later", house: "slytherin" },
        { text: "Report it to the teacher", house: "ravenclaw" },
        { text: "Offer to help them study instead", house: "hufflepuff" }
      ]
    },
    {
      question: "What's your favorite type of music?",
      options: [
        { text: "Energetic and powerful", house: "gryffindor" },
        { text: "Dark and mysterious", house: "slytherin" },
        { text: "Complex and thoughtful", house: "ravenclaw" },
        { text: "Happy and uplifting", house: "hufflepuff" }
      ]
    },
    {
      question: "How do you handle criticism?",
      options: [
        { text: "I stand up for myself", house: "gryffindor" },
        { text: "I use it to improve my strategy", house: "slytherin" },
        { text: "I analyze it to learn from it", house: "ravenclaw" },
        { text: "I try to understand the other person's perspective", house: "hufflepuff" }
      ]
    },
    {
      question: "What's your favorite type of food?",
      options: [
        { text: "Spicy and exciting", house: "gryffindor" },
        { text: "Sophisticated and fancy", house: "slytherin" },
        { text: "Healthy and nutritious", house: "ravenclaw" },
        { text: "Comfort food and desserts", house: "hufflepuff" }
      ]
    },
    {
      question: "What would you do if you were the last person in line for something popular?",
      options: [
        { text: "Try to find a way to get to the front", house: "gryffindor" },
        { text: "Convince someone to let me cut in", house: "slytherin" },
        { text: "Accept it and wait patiently", house: "ravenclaw" },
        { text: "Let someone else go ahead of me", house: "hufflepuff" }
      ]
    },
    {
      question: "What's your favorite season?",
      options: [
        { text: "Winter (for the adventure)", house: "gryffindor" },
        { text: "Autumn (for the mystery)", house: "slytherin" },
        { text: "Spring (for new beginnings)", house: "ravenclaw" },
        { text: "Summer (for the warmth)", house: "hufflepuff" }
      ]
    },
    {
      question: "How do you make decisions?",
      options: [
        { text: "I trust my gut feeling", house: "gryffindor" },
        { text: "I choose what's best for me", house: "slytherin" },
        { text: "I gather all the information first", house: "ravenclaw" },
        { text: "I think about how it affects others", house: "hufflepuff" }
      ]
    },
    {
      question: "What's your biggest fear?",
      options: [
        { text: "Being seen as weak or cowardly", house: "gryffindor" },
        { text: "Losing power or control", house: "slytherin" },
        { text: "Being ignorant or uninformed", house: "ravenclaw" },
        { text: "Being alone or unloved", house: "hufflepuff" }
      ]
    },
    {
      question: "What quality do you value most in a friend?",
      options: [
        { text: "Loyalty and bravery", house: "gryffindor" },
        { text: "Ambition and determination", house: "slytherin" },
        { text: "Intelligence and curiosity", house: "ravenclaw" },
        { text: "Kindness and patience", house: "hufflepuff" }
      ]
    }
  ];

  const houses = {
    gryffindor: {
      name: "Gryffindor",
      color: "#740001",
      description: "Brave, bold, and courageous! You have the heart of a lion and always stand up for what's right.",
      traits: ["Bravery", "Courage", "Determination", "Chivalry"],
      animal: "🦁",
      founder: "Godric Gryffindor"
    },
    slytherin: {
      name: "Slytherin",
      color: "#1a472a",
      description: "Ambitious, clever, and resourceful! You're determined to achieve your goals and make your mark on the world.",
      traits: ["Ambition", "Cunning", "Leadership", "Resourcefulness"],
      animal: "🐍",
      founder: "Salazar Slytherin"
    },
    ravenclaw: {
      name: "Ravenclaw",
      color: "#0e1a40",
      description: "Wise, creative, and curious! You love learning new things and solving puzzles.",
      traits: ["Intelligence", "Creativity", "Learning", "Wisdom"],
      animal: "🦅",
      founder: "Rowena Ravenclaw"
    },
    hufflepuff: {
      name: "Hufflepuff",
      color: "#ecb939",
      description: "Kind, loyal, and hardworking! You're a true friend who always helps others.",
      traits: ["Loyalty", "Kindness", "Hard Work", "Patience"],
      animal: "🦡",
      founder: "Helga Hufflepuff"
    }
  };

  const handleAnswer = (answer) => {
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Calculate house
      const houseCounts = {};
      newAnswers.forEach(answer => {
        houseCounts[answer.house] = (houseCounts[answer.house] || 0) + 1;
      });

      const sortedHouses = Object.entries(houseCounts).sort((a, b) => b[1] - a[1]);
      const resultHouse = sortedHouses[0][0];
      
      setHouse(houses[resultHouse]);
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResult(false);
    setHouse(null);
  };

  if (showResult && house) {
    return (
      <div className="page-container">
        <h1 className="page-title">⚡ Sorting Hat Results!</h1>
        
        <div className="card" style={{ 
          background: `linear-gradient(135deg, ${house.color}20, ${house.color}40)`,
          border: `3px solid ${house.color}`,
          textAlign: 'center',
          animation: 'bounce 1s ease-in-out'
        }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>
            {house.animal}
          </div>
          <h2 style={{ color: house.color, fontSize: '2.5rem', marginBottom: '1rem' }}>
            {house.name}!
          </h2>
          <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
            {house.description}
          </p>
          
          <div style={{ marginBottom: '2rem' }}>
            <h3>Your House Traits:</h3>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap', marginTop: '1rem' }}>
              {house.traits.map((trait, index) => (
                <span key={index} style={{
                  background: house.color,
                  color: 'white',
                  padding: '0.5rem 1rem',
                  borderRadius: '20px',
                  fontSize: '0.9rem'
                }}>
                  {trait}
                </span>
              ))}
            </div>
          </div>
          
          <p style={{ fontStyle: 'italic', marginBottom: '2rem' }}>
            "Founded by {house.founder}"
          </p>
          
          <button onClick={resetQuiz} className="btn">
            Take the Quiz Again!
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <h1 className="page-title">⚡ Harry Potter House Sorting Quiz</h1>
      
      <div className="card">
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h2>Question {currentQuestion + 1} of {questions.length}</h2>
          <div style={{ 
            width: '100%', 
            background: '#e0e0e0', 
            borderRadius: '10px', 
            height: '10px',
            marginTop: '1rem'
          }}>
            <div style={{
              width: `${((currentQuestion + 1) / questions.length) * 100}%`,
              background: 'linear-gradient(90deg, #1976d2, #42a5f5)',
              height: '100%',
              borderRadius: '10px',
              transition: 'width 0.3s ease'
            }}></div>
          </div>
        </div>
        
        <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem', textAlign: 'center' }}>
          {questions[currentQuestion].question}
        </h3>
        
        <div style={{ display: 'grid', gap: '1rem' }}>
          {questions[currentQuestion].options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(option)}
              className="btn"
              style={{
                background: 'linear-gradient(135deg, #f8f9fa, #e9ecef)',
                color: '#2c3e50',
                border: '2px solid #dee2e6',
                fontSize: '1.1rem',
                padding: '1rem 2rem',
                textAlign: 'left',
                width: '100%'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'linear-gradient(135deg, #1976d2, #42a5f5)';
                e.target.style.color = 'white';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'linear-gradient(135deg, #f8f9fa, #e9ecef)';
                e.target.style.color = '#2c3e50';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              {option.text}
            </button>
          ))}
        </div>
      </div>
      
      <div className="card">
        <h3>🏰 The Four Houses</h3>
        <div className="grid-2">
          <div style={{ borderLeft: '4px solid #740001', paddingLeft: '1rem' }}>
            <h4>🦁 Gryffindor</h4>
            <p>Brave and courageous students</p>
          </div>
          <div style={{ borderLeft: '4px solid #1a472a', paddingLeft: '1rem' }}>
            <h4>🐍 Slytherin</h4>
            <p>Ambitious and cunning students</p>
          </div>
          <div style={{ borderLeft: '4px solid #0e1a40', paddingLeft: '1rem' }}>
            <h4>🦅 Ravenclaw</h4>
            <p>Wise and intelligent students</p>
          </div>
          <div style={{ borderLeft: '4px solid #ecb939', paddingLeft: '1rem' }}>
            <h4>🦡 Hufflepuff</h4>
            <p>Loyal and hardworking students</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SortingGame;
