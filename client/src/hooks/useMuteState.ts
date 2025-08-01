import { useState, useEffect } from 'react';

const MUTE_STATE_KEY = 'namo_voice_muted';

export const useMuteState = () => {
  const [isMuted, setIsMuted] = useState(() => {
    try {
      const stored = localStorage.getItem(MUTE_STATE_KEY);
      return stored ? JSON.parse(stored) : false;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(MUTE_STATE_KEY, JSON.stringify(isMuted));
    } catch (error) {
      console.warn('Failed to save mute state:', error);
    }
  }, [isMuted]);

  const toggleMute = () => {
    setIsMuted((prev: boolean) => !prev);
  };

  return {
    isMuted,
    setIsMuted,
    toggleMute
  };
};

export default useMuteState;