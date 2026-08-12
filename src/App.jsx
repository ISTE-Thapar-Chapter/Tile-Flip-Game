import React, { useState, useEffect, useRef, useCallback } from 'react';
import BackgroundCanvas from './components/BackgroundCanvas';
import FxCanvas from './components/FxCanvas';
import Header from './components/Header';
import HUD from './components/HUD';
import GameBoard from './components/GameBoard';
import StartScreen from './components/StartScreen';
import GameOverScreen from './components/GameOverScreen';
import MessageBox from './components/MessageBox';
import { useGameAudio } from './hooks/useGameAudio';

const TECH_TILES = [
  { iconClass: 'fa-brands fa-node-js text-emerald-400', label: 'Node.js', color: '#10b981' },
  { iconClass: 'fa-brands fa-react text-cyan-400', label: 'React', color: '#06b6d4' },
  { iconClass: 'fa-brands fa-python text-yellow-400', label: 'Python', color: '#eab308' },
  { iconClass: 'fa-brands fa-java text-amber-500', label: 'Java', color: '#f59e0b' },
  { iconClass: 'fa-brands fa-github text-purple-300', label: 'GitHub', color: '#c084fc' },
  { iconClass: 'fa-brands fa-js-square text-yellow-300', label: 'JavaScript', color: '#fde047' },
  { iconClass: 'fa-brands fa-docker text-blue-400', label: 'Docker', color: '#60a5fa' },
  { iconClass: 'fa-brands fa-vuejs text-emerald-400', label: 'Vue.js', color: '#34d399' },
  { iconClass: 'fa-brands fa-html5 text-orange-500', label: 'HTML5', color: '#f97316' },
  { iconClass: 'fa-brands fa-css3-alt text-blue-500', label: 'CSS3', color: '#3b82f6' },
  { iconClass: 'fa-brands fa-instagram text-pink-500', label: 'Instagram', color: '#ec4899' },
  { iconClass: 'fa-brands fa-x-twitter text-slate-200', label: 'X / Twitter', color: '#e2e8f0' }
];

export default function App() {
  const { isMuted, toggleMute, playSound } = useGameAudio();
  const fxRef = useRef(null);

  // Game Settings & State
  const [screen, setScreen] = useState('START'); // 'START', 'PREVIEW', 'PLAYING', 'GAMEOVER'
  const [gridSize, setGridSize] = useState('4x4');
  const [totalPairs, setTotalPairs] = useState(8);
  const [maxTime, setMaxTime] = useState(60);
  const [lives, setLives] = useState(5);
  const [maxLives] = useState(5);
  const [time, setTime] = useState(60);
  const [score, setScore] = useState(0);
  const [flips, setFlips] = useState(0);
  const [matchedPairs, setMatchedPairs] = useState(0);
  const [comboCount, setComboCount] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    return parseInt(localStorage.getItem('iste_tile_highscore') || '0', 10);
  });
  const [isWin, setIsWin] = useState(false);

  // Cards state
  const [cards, setCards] = useState([]);
  const [firstCard, setFirstCard] = useState(null);
  const [secondCard, setSecondCard] = useState(null);
  const [isFlipping, setIsFlipping] = useState(false);
  const [message, setMessage] = useState(null);

  const showToast = useCallback((text, isCombo = false) => {
    setMessage({ text, isCombo });
    setTimeout(() => {
      setMessage(null);
    }, 1400);
  }, []);

  // Timer interval
  useEffect(() => {
    let timerId;
    if (screen === 'PLAYING') {
      timerId = setInterval(() => {
        setTime((prevTime) => {
          if (prevTime <= 1) {
            clearInterval(timerId);
            setIsWin(false);
            setScreen('GAMEOVER');
            playSound('gameover');
            return 0;
          }
          return prevTime - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerId);
  }, [screen, playSound]);

  // Update high score
  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('iste_tile_highscore', score.toString());
    }
  }, [score, highScore]);

  // Start game flow
  const handleStartGame = useCallback(() => {
    let pairs = 8;
    let duration = 60;
    if (gridSize === '4x3') {
      pairs = 6;
      duration = 60;
    } else if (gridSize === '4x5') {
      pairs = 10;
      duration = 75;
    }

    setTotalPairs(pairs);
    setMaxTime(duration);
    setTime(duration);
    setLives(maxLives);
    setScore(0);
    setFlips(0);
    setMatchedPairs(0);
    setComboCount(0);
    setFirstCard(null);
    setSecondCard(null);
    setIsFlipping(false);

    // Create & shuffle cards
    const selectedTech = TECH_TILES.slice(0, pairs);
    const tileTechList = [...selectedTech, ...selectedTech];
    for (let i = tileTechList.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [tileTechList[i], tileTechList[j]] = [tileTechList[j], tileTechList[i]];
    }

    const initialCards = tileTechList.map((tech, index) => ({
      id: index,
      iconClass: tech.iconClass,
      label: tech.label,
      color: tech.color,
      isFlipped: true, // flipped during preview
      isMatched: false,
      isWrong: false
    }));

    setCards(initialCards);
    setScreen('PREVIEW');

    // Preview show-and-hide for 2.8 seconds
    setTimeout(() => {
      setCards((prevCards) =>
        prevCards.map((c) => ({ ...c, isFlipped: false }))
      );
      setScreen('PLAYING');
    }, 2800);
  }, [gridSize, maxLives]);

  // Handle tile click
  const handleCardClick = useCallback((clickedCard, e) => {
    if (
      screen !== 'PLAYING' ||
      isFlipping ||
      clickedCard.isFlipped ||
      clickedCard.isMatched ||
      (firstCard && firstCard.id === clickedCard.id)
    ) {
      return;
    }

    // Capture bounding rect safely before async timeout
    const clickTarget = e?.currentTarget;
    const clickRect = clickTarget ? clickTarget.getBoundingClientRect() : null;

    // Trigger immediate click shockwave effect at tile position
    if (clickRect && fxRef.current) {
      fxRef.current.spawnClickShockwave(
        clickRect.left + clickRect.width / 2,
        clickRect.top + clickRect.height / 2,
        clickedCard.color || '#00f0ff'
      );
    }

    playSound('flip');
    setFlips((prev) => prev + 1);

    // Flip card
    setCards((prevCards) =>
      prevCards.map((c) =>
        c.id === clickedCard.id ? { ...c, isFlipped: true } : c
      )
    );

    if (!firstCard) {
      setFirstCard(clickedCard);
    } else {
      setSecondCard(clickedCard);
      setIsFlipping(true);

      // Check match after flip transition
      setTimeout(() => {
        const isMatch = firstCard.label === clickedCard.label;

        if (isMatch) {
          // Mark matched
          setCards((prevCards) =>
            prevCards.map((c) =>
              c.id === firstCard.id || c.id === clickedCard.id
                ? { ...c, isMatched: true }
                : c
            )
          );

          setMatchedPairs((prev) => {
            const nextMatched = prev + 1;

            // Check Win Condition
            if (nextMatched === totalPairs) {
              setIsWin(true);
              setScreen('GAMEOVER');
              playSound('win');
              if (fxRef.current) fxRef.current.triggerConfetti();
            }
            return nextMatched;
          });

          // Combo calculation
          setComboCount((prevCombo) => {
            const nextCombo = prevCombo + 1;
            const points = 100 * nextCombo;
            setScore((s) => s + points);

            if (nextCombo > 1) {
              showToast(`🔥 ${nextCombo}x COMBO! +${points} PTS`, true);
            } else {
              showToast(`Matched! +${points} PTS`);
            }
            return nextCombo;
          });

          // Spawn match spark burst
          if (clickRect && fxRef.current) {
            fxRef.current.spawnMatchSparks(
              clickRect.left + clickRect.width / 2,
              clickRect.top + clickRect.height / 2
            );
          }

          playSound('correct');
          setFirstCard(null);
          setSecondCard(null);
          setIsFlipping(false);
        } else {
          // Wrong match
          setComboCount(0);
          setCards((prevCards) =>
            prevCards.map((c) =>
              c.id === firstCard.id || c.id === clickedCard.id
                ? { ...c, isWrong: true }
                : c
            )
          );

          playSound('wrong');
          showToast('Try Again!');

          // Unflip after shake
          setTimeout(() => {
            setCards((prevCards) =>
              prevCards.map((c) =>
                c.id === firstCard.id || c.id === clickedCard.id
                  ? { ...c, isFlipped: false, isWrong: false }
                  : c
              )
            );
            setFirstCard(null);
            setSecondCard(null);
            setIsFlipping(false);
          }, 700);

          setLives((prevLives) => {
            const nextLives = prevLives - 1;
            if (nextLives <= 0) {
              setIsWin(false);
              setScreen('GAMEOVER');
              playSound('gameover');
            }
            return nextLives;
          });
        }
      }, 600);
    }
  }, [screen, isFlipping, firstCard, totalPairs, playSound, showToast]);

  return (
    <div className="flex justify-center items-center min-h-screen p-3 sm:p-6 relative">
      {/* Canvas Effects */}
      <BackgroundCanvas />
      <FxCanvas ref={fxRef} />

      {/* Floating Message Toast */}
      <MessageBox message={message} />

      {/* Main Glass Application Frame */}
      <div className="glass-panel relative w-full max-w-[680px] p-4 sm:p-6 rounded-3xl flex flex-col gap-4 sm:gap-6 z-10 transition-all duration-500">
        <Header
          isMuted={isMuted}
          toggleMute={toggleMute}
          highScore={highScore}
        />

        <HUD
          lives={lives}
          maxLives={maxLives}
          score={score}
          flips={flips}
          time={time}
          maxTime={maxTime}
        />

        <GameBoard
          cards={cards}
          onCardClick={handleCardClick}
          gridSize={gridSize}
        />

        {/* Start Overlay Modal */}
        {screen === 'START' && (
          <StartScreen
            gridSize={gridSize}
            setGridSize={setGridSize}
            onStartGame={handleStartGame}
          />
        )}

        {/* Game Over / Victory Overlay Modal */}
        {screen === 'GAMEOVER' && (
          <GameOverScreen
            isWin={isWin}
            score={score}
            time={time}
            flips={flips}
            matchedPairs={matchedPairs}
            lives={lives}
            maxTime={maxTime}
            onRestart={handleStartGame}
          />
        )}
      </div>
    </div>
  );
}
