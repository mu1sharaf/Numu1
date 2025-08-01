import { useEffect, useRef } from 'react';
import { useVoiceAssistant } from './useVoiceAssistant';
import { useMuteState } from './useMuteState';

interface AutoVoiceOptions {
  message: string;
  delay?: number; // Delay in milliseconds before speaking
  enabled?: boolean; // Whether auto-voice is enabled
}

export const useAutoVoice = ({ message, delay = 2000, enabled = true }: AutoVoiceOptions) => {
  const { speak, isSupported } = useVoiceAssistant({
    lang: 'ar-SA',
    rate: 0.8,
    pitch: 1.0,
    volume: 1.0
  });
  const { isMuted } = useMuteState();
  const hasSpoken = useRef(false);

  useEffect(() => {
    if (!enabled || !isSupported || hasSpoken.current || !message || isMuted) {
      return;
    }

    const timer = setTimeout(async () => {
      try {
        // Check if user has interacted with the page (required for auto-play)
        // Modern browsers require user interaction before playing audio
        const playAudio = async () => {
          await speak(message);
          hasSpoken.current = true;
        };

        // Try to play immediately, fallback to user interaction
        try {
          await playAudio();
        } catch (error) {
          console.log('Auto-voice requires user interaction, waiting for user gesture');
          
          // Add event listener for first user interaction
          const handleUserInteraction = async () => {
            try {
              await playAudio();
              document.removeEventListener('click', handleUserInteraction);
              document.removeEventListener('touchstart', handleUserInteraction);
              document.removeEventListener('keydown', handleUserInteraction);
            } catch (err) {
              console.error('Auto-voice failed after user interaction:', err);
            }
          };

          document.addEventListener('click', handleUserInteraction, { once: true });
          document.addEventListener('touchstart', handleUserInteraction, { once: true });
          document.addEventListener('keydown', handleUserInteraction, { once: true });
        }
      } catch (error) {
        console.error('Auto-voice error:', error);
      }
    }, delay);

    return () => {
      clearTimeout(timer);
    };
  }, [message, delay, enabled, isSupported, speak, isMuted]);

  return {
    hasSpoken: hasSpoken.current,
    isSupported
  };
};

export default useAutoVoice;