import { useRef, useState, useCallback } from 'react';

export function useGameAudio() {
  const [isMuted, setIsMuted] = useState(false);

  const audioRefs = {
    flip: useRef(new Audio('/pics/flip-switch-304548.mp3')),
    correct: useRef(new Audio('/pics/correct-356013.mp3')),
    wrong: useRef(new Audio('/pics/wronganswer-37702.mp3')),
    gameover: useRef(new Audio('/pics/gameover-86548.mp3')),
    win: useRef(new Audio('/pics/you-win-sequence-2-183949.mp3'))
  };

  const playSound = useCallback((soundKey) => {
    if (isMuted) return;
    const audio = audioRefs[soundKey]?.current;
    if (audio) {
      audio.currentTime = 0;
      audio.play().catch((e) => console.log('Audio autoplay prevented:', e));
    }
  }, [isMuted]);

  const toggleMute = useCallback(() => {
    setIsMuted(prev => !prev);
  }, []);

  return { isMuted, toggleMute, playSound };
}
