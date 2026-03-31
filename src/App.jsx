import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import "./App.css";

import song from "./assets/song.mp3";
import img1 from "./assets/img1.jpeg";
import img2 from "./assets/img2.jpeg";
import img3 from "./assets/img3.jpeg";
import img4 from "./assets/img3.jpeg";
 

function App() {
  const [entered, setEntered] = useState(false);
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [noPos, setNoPos] = useState({ top: "50%", left: "60%" });
  const audioRef = useRef(null);

  const images = [img1, img2, img3, img4];

  const fullText = `Priya 💖
You are my everything.
Every moment with you feels magical ✨
I promise to love you forever ❤️`;

  const handleYes = () => {
    setEntered(true);
    audioRef.current.play();
  };

  const moveNo = () => {
    setNoPos({
      top: `${Math.random() * 80}%`,
      left: `${Math.random() * 80}%`,
    });
  };

  // slideshow
  useEffect(() => {
    if (entered) {
      const interval = setInterval(() => {
        setIndex((prev) => (prev + 1) % images.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [entered]);

  // typing
  useEffect(() => {
    if (entered) {
      let i = 0;
      const typing = setInterval(() => {
        setText(fullText.slice(0, i));
        i++;
        if (i > fullText.length) clearInterval(typing);
      }, 15);
      return () => clearInterval(typing);
    }
  }, [entered]);

  return (
    <div className="container">
      <audio ref={audioRef} src={song} loop />

      {!entered && (
        <>
          <div className="night-bg"></div>

          <h1 className="question">Will you marry me? 💍</h1>

          {/* ✅ Buttons Container */}
          <div className="btn-container">
            <button className="yes-btn" onClick={handleYes}>
              Yes 😍
            </button>

            <button
              className="no-btn"
              style={{ top: noPos.top, left: noPos.left }}
              onClick={moveNo}   // ✅ click pe move
            >
              No 😏
            </button>
          </div>
        </>
      )}

      {entered && (
        <>
          <div className="night-bg"></div>
          <div className="stars"></div>

          {/* ❤️ Heart Rain */}
          {[...Array(40)].map((_, i) => (
            <motion.div
              key={i}
              className="heart"
              initial={{ y: -100 }}
              animate={{ y: "110vh" }}
              transition={{
                duration: 8 + Math.random() * 5,
                delay: Math.random() * 5,
                repeat: Infinity,
              }}
              style={{
                left: `${Math.random() * 100}%`,
                fontSize: `${10 + Math.random() * 15}px`,
              }}
            >
              ❤️
            </motion.div>
          ))}

          <h1 className="title">Priya 💖</h1>

          <div className="slider">
            <img src={images[index]} alt="memory" />
          </div>

          <div className="chat-box">
            <p>{text}</p>
          </div>

          <div className="flower left">🌸</div>
          <div className="flower right">🌸</div>

          <div className="tree"></div>
        </>
      )}
    </div>
  );
}

export default App;