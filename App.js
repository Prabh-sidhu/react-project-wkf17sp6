import React, { useState } from "react";

const questions = [
  {
    question: "A crisis threatens your people. How do you respond?",
    answers: [
      { text: "Gather the senate and debate until consensus emerges", scores: { republic: 3, athens: 2 } },
      { text: "Take decisive military action. Strength is the only answer", scores: { empire: 2, sparta: 3 } },
      { text: "Employ diplomacy and cunning to outmaneuver enemies", scores: { byzantine: 3, macedonia: 1 } },
      { text: "Consult philosophers and oracles for wisdom", scores: { athens: 3, byzantine: 1 } },
      { text: "Lead the charge personally. Glory awaits the bold", scores: { macedonia: 3, empire: 2 } }
    ]
  },
  {
    question: "What is the highest virtue?",
    answers: [
      { text: "Duty to the state above all personal desires", scores: { republic: 3, sparta: 2 } },
      { text: "Glory and eternal fame through conquest", scores: { empire: 2, macedonia: 3 } },
      { text: "Knowledge, wisdom, and the pursuit of truth", scores: { athens: 3, byzantine: 1 } },
      { text: "Discipline, endurance, and physical excellence", scores: { sparta: 3, republic: 1 } },
      { text: "Adaptability and survival against all odds", scores: { byzantine: 3, empire: 1 } }
    ]
  },
  {
    question: "How should society be organized?",
    answers: [
      { text: "Elected officials serving limited terms, checked by institutions", scores: { republic: 3, athens: 2 } },
      { text: "A strong emperor backed by loyal legions", scores: { empire: 3, macedonia: 1 } },
      { text: "Direct democracy. Every citizen has a voice", scores: { athens: 3, republic: 1 } },
      { text: "A warrior elite governing through strength", scores: { sparta: 3, empire: 1 } },
      { text: "A bureaucratic empire of laws and hierarchy", scores: { byzantine: 3, republic: 1 } }
    ]
  },
  {
    question: "Your enemy offers peace. What do you demand?",
    answers: [
      { text: "Reasonable terms that ensure lasting stability", scores: { republic: 3, byzantine: 2 } },
      { text: "Total submission. They will become part of my empire", scores: { empire: 3, macedonia: 2 } },
      { text: "Economic tribute and cultural exchange", scores: { athens: 2, byzantine: 3 } },
      { text: "Their finest warriors must serve in my army", scores: { sparta: 3, empire: 1 } },
      { text: "All their lands become mine. I do not stop", scores: { macedonia: 3, empire: 2 } }
    ]
  },
  {
    question: "What legacy do you wish to leave?",
    answers: [
      { text: "Institutions and laws that outlast any ruler", scores: { republic: 3, byzantine: 2 } },
      { text: "Monuments, roads, and an empire spanning continents", scores: { empire: 3, macedonia: 1 } },
      { text: "Philosophy, art, and the elevation of the human mind", scores: { athens: 3, byzantine: 1 } },
      { text: "Stories of valor that inspire warriors for millennia", scores: { sparta: 3, macedonia: 1 } },
      { text: "A world transformed. Nothing will ever be the same", scores: { macedonia: 3, empire: 2 } }
    ]
  },
  {
    question: "A trusted advisor betrays you. How do you react?",
    answers: [
      { text: "Put them on trial. Justice must be seen to be done", scores: { republic: 3, athens: 2 } },
      { text: "Make an example of them that none will forget", scores: { empire: 3, sparta: 1 } },
      { text: "Outmaneuver them politically, then exile them", scores: { byzantine: 3, republic: 1 } },
      { text: "Challenge them to single combat. Honor demands it", scores: { sparta: 3, macedonia: 1 } },
      { text: "Keep enemies close. Their skills may still serve me", scores: { macedonia: 2, byzantine: 3 } }
    ]
  },
  {
    question: "What role does religion play in your realm?",
    answers: [
      { text: "Traditional rites maintain cosmic and civic order", scores: { republic: 3, sparta: 1 } },
      { text: "The emperor is divine. Worship strengthens the state", scores: { empire: 3, byzantine: 1 } },
      { text: "Faith is the empire’s soul and unifying force", scores: { byzantine: 3, republic: 1 } },
      { text: "Gods favor those who honor them through excellence", scores: { athens: 2, sparta: 3 } },
      { text: "I will unite all peoples under one divine vision", scores: { macedonia: 3, empire: 2 } }
    ]
  },
  {
    question: "How do you spend your leisure time?",
    answers: [
      { text: "Reading law, discussing politics with peers", scores: { republic: 3, athens: 2 } },
      { text: "Grand feasts, games, and displays of power", scores: { empire: 3, macedonia: 1 } },
      { text: "Philosophical debate, theater, and symposia", scores: { athens: 3, byzantine: 1 } },
      { text: "Training, hunting, and testing physical limits", scores: { sparta: 3, empire: 1 } },
      { text: "Planning the next campaign. Rest is for the grave", scores: { macedonia: 3, sparta: 1 } }
    ]
  }
];

const empires = {
  republic: {
    name: "The Roman Republic",
    era: "509 - 27 BCE",
    tagline: "Duty Before Glory",
    description:
      "You embody the spirit of ancient Rome’s Republic, an era of civic virtue, checks and balances, and the belief that no one is above the state. Like Cincinnatus, you serve when called and return to your plow when done.",
    traits: ["Pragmatic", "Institutional", "Dutiful", "Collective-minded"],
    hero: "Cicero, Cato the Elder, Cincinnatus",
    gradient: "linear-gradient(135deg, #8B0000 0%, #DC143C 50%, #B22222 100%)",
    accent: "#FFD700",
    symbol: "🏛️"
  },
  empire: {
    name: "The Roman Empire",
    era: "27 BCE - 476 CE",
    tagline: "All Roads Lead to Glory",
    description:
      "You possess the ambition and grandeur of Imperial Rome at its zenith. You think in terms of centuries and continents. Infrastructure, legions, and lasting monuments: you build empires that echo through eternity.",
    traits: ["Ambitious", "Strategic", "Majestic", "Pragmatic Power"],
    hero: "Augustus, Trajan, Hadrian",
    gradient: "linear-gradient(135deg, #4A0E0E 0%, #8B0000 50%, #660000 100%)",
    accent: "#C9B037",
    symbol: "🦅"
  },
  byzantine: {
    name: "The Byzantine Empire",
    era: "330 - 1453 CE",
    tagline: "The Empire That Would Not Die",
    description:
      "You are the survivor: cunning, adaptable, and endlessly sophisticated. While others fell, you mastered diplomacy, bureaucracy, and intrigue. Your court is a labyrinth, your faith unshakeable, your resilience legendary.",
    traits: ["Cunning", "Resilient", "Orthodox", "Diplomatic"],
    hero: "Justinian, Theodora, Basil II",
    gradient: "linear-gradient(135deg, #2E1A47 0%, #4B0082 50%, #6A0DAD 100%)",
    accent: "#FFD700",
    symbol: "☦️"
  },
  athens: {
    name: "Ancient Athens",
    era: "508 - 322 BCE",
    tagline: "Know Thyself",
    description:
      "You are a child of Athena, lover of wisdom, democracy, and the examined life. The agora calls to you: debate, theater, philosophy, and the radical experiment of citizen rule. Beauty and truth are your north stars.",
    traits: ["Philosophical", "Democratic", "Artistic", "Questioning"],
    hero: "Pericles, Socrates, Plato",
    gradient: "linear-gradient(135deg, #1E3A5F 0%, #2E5A8B 50%, #4682B4 100%)",
    accent: "#F5F5DC",
    symbol: "🦉"
  },
  sparta: {
    name: "Ancient Sparta",
    era: "900 - 192 BCE",
    tagline: "Come Back With Your Shield, Or On It",
    description:
      "You are Lacedaemonian to your core, forged in discipline, tempered by hardship. Luxury is weakness; excellence is earned through suffering. Your word is bond, your body a weapon, your courage absolute.",
    traits: ["Disciplined", "Austere", "Warrior", "Collective Honor"],
    hero: "Leonidas, Lycurgus",
    gradient: "linear-gradient(135deg, #1a1a1a 0%, #3d0c02 50%, #5C0000 100%)",
    accent: "#C41E3A",
    symbol: "🛡️"
  },
  macedonia: {
    name: "The Macedonian Empire",
    era: "336 - 323 BCE",
    tagline: "To The Ends of The Earth",
    description:
      "You are Alexander. The world is not enough. Where others see limits, you see horizons. Boldness is your genius, speed your weapon. You don’t conquer empires; you fuse civilizations and reshape history itself.",
    traits: ["Visionary", "Bold", "Charismatic", "Restless"],
    hero: "Alexander the Great, Philip II",
    gradient: "linear-gradient(135deg, #B8860B 0%, #DAA520 50%, #FFD700 100%)",
    accent: "#1a1a1a",
    symbol: "⚔️"
  }
};

export default function EmpireQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(-1);
  const [scores, setScores] = useState({
    republic: 0,
    empire: 0,
    byzantine: 0,
    athens: 0,
    sparta: 0,
    macedonia: 0
  });
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [result, setResult] = useState(null);
  const [fadeIn, setFadeIn] = useState(true);

  const handleStart = () => {
    setFadeIn(false);
    setTimeout(() => {
      setCurrentQuestion(0);
      setFadeIn(true);
    }, 400);
  };

  const handleAnswer = (answer) => {
    setSelectedAnswer(answer);
    const newScores = { ...scores };
    Object.entries(answer.scores).forEach(([empireKey, points]) => {
      newScores[empireKey] += points;
    });
    setScores(newScores);

    setTimeout(() => {
      setFadeIn(false);
      setTimeout(() => {
        setSelectedAnswer(null);
        if (currentQuestion < questions.length - 1) {
          setCurrentQuestion(currentQuestion + 1);
        } else {
          const winner = Object.entries(newScores).reduce((a, b) => (a[1] > b[1] ? a : b))[0];
          setResult(empires[winner]);
        }
        setFadeIn(true);
      }, 400);
    }, 600);
  };

  const handleRestart = () => {
    setFadeIn(false);
    setTimeout(() => {
      setCurrentQuestion(-1);
      setScores({ republic: 0, empire: 0, byzantine: 0, athens: 0, sparta: 0, macedonia: 0 });
      setResult(null);
      setFadeIn(true);
    }, 400);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(ellipse at top, rgba(139, 69, 19, 0.15) 0%, transparent 50%), radial-gradient(ellipse at bottom, rgba(101, 67, 33, 0.1) 0%, transparent 50%), linear-gradient(180deg, #0d0d0d 0%, #1a1410 50%, #0d0908 100%)",
        fontFamily: "'Cormorant Garamond', Georgia, serif",
        color: "#e8dcc8",
        padding: "40px 20px",
        position: "relative",
        overflow: "hidden"
      }}
    >
      {/* Decorative grid */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage:
            "repeating-linear-gradient(90deg, transparent, transparent 100px, rgba(139, 115, 85, 0.03) 100px, rgba(139, 115, 85, 0.03) 101px), repeating-linear-gradient(0deg, transparent, transparent 100px, rgba(139, 115, 85, 0.03) 100px, rgba(139, 115, 85, 0.03) 101px)",
          pointerEvents: "none"
        }}
      />

      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Cinzel:wght@400;500;600;700&display=swap");

        @keyframes shimmer {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        .answer-btn {
          background: linear-gradient(135deg, rgba(30, 25, 20, 0.9) 0%, rgba(45, 35, 25, 0.9) 100%);
          border: 1px solid rgba(139, 115, 85, 0.3);
          color: #d4c4a8;
          padding: 20px 28px;
          font-size: 17px;
          font-family: "Cormorant Garamond", Georgia, serif;
          cursor: pointer;
          text-align: left;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }

        .answer-btn::before {
          content: "";
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.1), transparent);
          transition: left 0.5s;
        }

        .answer-btn:hover::before {
          left: 100%;
        }

        .answer-btn:hover {
          background: linear-gradient(135deg, rgba(45, 35, 25, 0.95) 0%, rgba(60, 45, 30, 0.95) 100%);
          border-color: rgba(212, 175, 55, 0.5);
          transform: translateX(8px);
          box-shadow: 0 4px 20px rgba(212, 175, 55, 0.15);
        }

        .answer-btn.selected {
          background: linear-gradient(135deg, rgba(139, 0, 0, 0.4) 0%, rgba(60, 30, 20, 0.9) 100%);
          border-color: rgba(212, 175, 55, 0.8);
          box-shadow: 0 0 30px rgba(212, 175, 55, 0.2);
        }

        .start-btn {
          background: linear-gradient(135deg, #8B0000 0%, #660000 100%);
          border: 2px solid #d4af37;
          color: #ffd700;
          padding: 20px 60px;
          font-size: 22px;
          font-family: "Cinzel", serif;
          font-weight: 600;
          letter-spacing: 4px;
          cursor: pointer;
          transition: all 0.4s;
          text-transform: uppercase;
          position: relative;
          overflow: hidden;
        }

        .start-btn:hover {
          background: linear-gradient(135deg, #a00000 0%, #800000 100%);
          transform: scale(1.05);
          box-shadow: 0 0 40px rgba(212, 175, 55, 0.4);
        }

        .restart-btn {
          background: transparent;
          border: 1px solid rgba(212, 175, 55, 0.5);
          color: #d4af37;
          padding: 14px 40px;
          font-size: 16px;
          font-family: "Cinzel", serif;
          letter-spacing: 3px;
          cursor: pointer;
          transition: all 0.3s;
          text-transform: uppercase;
        }

        .restart-btn:hover {
          background: rgba(212, 175, 55, 0.1);
          border-color: #d4af37;
        }
      `}</style>

      <div
        style={{
          maxWidth: "800px",
          margin: "0 auto",
          position: "relative",
          opacity: fadeIn ? 1 : 0,
          transform: fadeIn ? "translateY(0)" : "translateY(20px)",
          transition: "all 0.4s ease-out"
        }}
      >
        {/* Start Screen */}
        {currentQuestion === -1 && !result && (
          <div style={{ textAlign: "center", paddingTop: "60px" }}>
            <div
              style={{
                fontSize: "80px",
                marginBottom: "20px",
                animation: "float 3s ease-in-out infinite"
              }}
            >
              🏛️
            </div>

            <h1
              style={{
                fontFamily: "'Cinzel', serif",
                fontSize: "clamp(32px, 6vw, 56px)",
                fontWeight: 700,
                letterSpacing: "6px",
                marginBottom: "10px",
                background: "linear-gradient(180deg, #ffd700 0%, #d4af37 50%, #b8860b 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                textTransform: "uppercase",
                textShadow: "0 0 40px rgba(212, 175, 55, 0.3)"
              }}
            >
              Which Ancient Empire
            </h1>

            <h2
              style={{
                fontFamily: "'Cinzel', serif",
                fontSize: "clamp(20px, 4vw, 32px)",
                fontWeight: 400,
                letterSpacing: "8px",
                color: "#a09080",
                marginBottom: "40px",
                textTransform: "uppercase"
              }}
            >
              Are You?
            </h2>

            <p
              style={{
                fontSize: "20px",
                lineHeight: 1.8,
                maxWidth: "550px",
                margin: "0 auto 50px",
                color: "#b8a888",
                fontStyle: "italic"
              }}
            >
              Eight questions stand between you and the truth of your soul. Answer wisely, and discover which
              civilization of the ancient Mediterranean world mirrors your deepest nature.
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: "20px",
                marginBottom: "50px"
              }}
            >
              {["🦅 Rome", "🦉 Athens", "🛡️ Sparta", "☦️ Byzantium", "⚔️ Macedonia"].map((item, i) => (
                <span
                  key={i}
                  style={{
                    padding: "8px 16px",
                    background: "rgba(139, 115, 85, 0.15)",
                    border: "1px solid rgba(139, 115, 85, 0.3)",
                    fontSize: "14px",
                    letterSpacing: "2px",
                    color: "#a09080"
                  }}
                >
                  {item}
                </span>
              ))}
            </div>

            <button className="start-btn" onClick={handleStart}>
              Begin
            </button>
          </div>
        )}

        {/* Question Screen */}
        {currentQuestion >= 0 && !result && (
          <div>
            {/* Progress */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "12px",
                marginBottom: "50px"
              }}
            >
              {questions.map((_, i) => (
                <div
                  key={i}
                  style={{
                    width: "40px",
                    height: "4px",
                    background:
                      i <= currentQuestion
                        ? "linear-gradient(90deg, #d4af37, #ffd700)"
                        : "rgba(139, 115, 85, 0.3)",
                    transition: "all 0.5s",
                    boxShadow: i <= currentQuestion ? "0 0 10px rgba(212, 175, 55, 0.5)" : "none"
                  }}
                />
              ))}
            </div>

            <div
              style={{
                textAlign: "center",
                marginBottom: "20px",
                fontFamily: "'Cinzel', serif",
                fontSize: "14px",
                letterSpacing: "4px",
                color: "#8a7a6a",
                textTransform: "uppercase"
              }}
            >
              Question {currentQuestion + 1} of {questions.length}
            </div>

            <h2
              style={{
                fontFamily: "'Cinzel', serif",
                fontSize: "clamp(22px, 4vw, 32px)",
                fontWeight: 600,
                textAlign: "center",
                marginBottom: "50px",
                lineHeight: 1.4,
                color: "#f0e6d3"
              }}
            >
              {questions[currentQuestion].question}
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {questions[currentQuestion].answers.map((answer, i) => (
                <button
                  key={i}
                  className={`answer-btn ${selectedAnswer === answer ? "selected" : ""}`}
                  onClick={() => !selectedAnswer && handleAnswer(answer)}
                  disabled={selectedAnswer !== null}
                  style={{ opacity: selectedAnswer && selectedAnswer !== answer ? 0.5 : 1 }}
                >
                  <span
                    style={{
                      fontFamily: "'Cinzel', serif",
                      fontSize: "14px",
                      color: "#8a7a6a",
                      marginRight: "16px"
                    }}
                  >
                    {String.fromCharCode(65 + i)}.
                  </span>
                  {answer.text}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Result Screen */}
        {result && (
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontFamily: "'Cinzel', serif",
                fontSize: "14px",
                letterSpacing: "6px",
                color: "#8a7a6a",
                marginBottom: "30px",
                textTransform: "uppercase"
              }}
            >
              Your True Nature Revealed
            </div>

            <div
              style={{
                fontSize: "100px",
                marginBottom: "30px",
                filter: "drop-shadow(0 0 30px rgba(212, 175, 55, 0.4))",
                animation: "float 3s ease-in-out infinite"
              }}
            >
              {result.symbol}
            </div>

            <h1
              style={{
                fontFamily: "'Cinzel', serif",
                fontSize: "clamp(28px, 5vw, 48px)",
                fontWeight: 700,
                marginBottom: "10px",
                background: result.gradient,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                textTransform: "uppercase",
                letterSpacing: "4px"
              }}
            >
              {result.name}
            </h1>

            <div
              style={{
                fontSize: "16px",
                color: "#8a7a6a",
                marginBottom: "15px",
                letterSpacing: "3px"
              }}
            >
              {result.era}
            </div>

            <div
              style={{
                fontFamily: "'Cinzel', serif",
                fontSize: "22px",
                fontStyle: "italic",
                color: result.accent,
                marginBottom: "40px",
                letterSpacing: "2px"
              }}
            >
              "{result.tagline}"
            </div>

            <div
              style={{
                background: "linear-gradient(135deg, rgba(30, 25, 20, 0.8) 0%, rgba(45, 35, 25, 0.8) 100%)",
                border: "1px solid rgba(139, 115, 85, 0.3)",
                padding: "40px",
                marginBottom: "40px",
                textAlign: "left"
              }}
            >
              <p
                style={{
                  fontSize: "19px",
                  lineHeight: 1.9,
                  marginBottom: "30px",
                  color: "#d4c4a8"
                }}
              >
                {result.description}
              </p>

              <div style={{ marginBottom: "25px" }}>
                <div
                  style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: "12px",
                    letterSpacing: "4px",
                    color: "#8a7a6a",
                    marginBottom: "12px",
                    textTransform: "uppercase"
                  }}
                >
                  Core Traits
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                  {result.traits.map((trait, i) => (
                    <span
                      key={i}
                      style={{
                        padding: "8px 16px",
                        background: "linear-gradient(135deg, rgba(139, 115, 85, 0.2), rgba(100, 80, 60, 0.2))",
                        border: "1px solid rgba(139, 115, 85, 0.4)",
                        fontSize: "14px",
                        letterSpacing: "1px",
                        color: "#c4b498"
                      }}
                    >
                      {trait}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div
                  style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: "12px",
                    letterSpacing: "4px",
                    color: "#8a7a6a",
                    marginBottom: "8px",
                    textTransform: "uppercase"
                  }}
                >
                  Legendary Figures
                </div>
                <div style={{ color: "#b8a888", fontSize: "16px" }}>{result.hero}</div>
              </div>
            </div>

            <button className="restart-btn" onClick={handleRestart}>
              Take The Quiz Again
            </button>
          </div>
        )}

        {/* Footer decoration */}
        <div
          style={{
            textAlign: "center",
            marginTop: "80px",
            paddingTop: "40px",
            borderTop: "1px solid rgba(139, 115, 85, 0.2)"
          }}
        >
          <div
            style={{
              fontSize: "24px",
              letterSpacing: "20px",
              color: "rgba(139, 115, 85, 0.4)",
              marginBottom: "10px"
            }}
          >
            ✦ ✦ ✦
          </div>
          <div
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "11px",
              letterSpacing: "4px",
              color: "rgba(139, 115, 85, 0.4)",
              textTransform: "uppercase",
              marginBottom: "20px"
            }}
          >
            SPQR • ΑΘΗΝΑΙ • ΣΠΑΡΤΗ • ΒΑΣΙΛΕΙΑ
          </div>
          <div
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "12px",
              color: "rgba(139, 115, 85, 0.35)",
              letterSpacing: "2px",
              fontStyle: "italic"
            }}
          >
            Rebecca™
          </div>
        </div>
      </div>
    </div>
  );
}