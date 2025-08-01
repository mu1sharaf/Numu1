import { useState, useCallback, useEffect, useMemo } from 'react';
import { useMuteState } from './useMuteState';

interface VoiceAssistantOptions {
  lang?: string;
  rate?: number;
  pitch?: number;
  volume?: number;
}

export const useVoiceAssistant = (options: VoiceAssistantOptions = {}) => {
  const [isSupported, setIsSupported] = useState(() => 'speechSynthesis' in window);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { isMuted } = useMuteState();

  // Memoize options to prevent unnecessary re-renders
  const memoizedOptions = useMemo(() => options, [
    options.lang,
    options.rate,
    options.pitch,
    options.volume
  ]);

  // Initialize support check on mount
  useEffect(() => {
    setIsSupported('speechSynthesis' in window);
  }, []);

  // Check if speech synthesis is supported
  const checkSupport = useCallback(() => {
    const supported = 'speechSynthesis' in window;
    return supported;
  }, []);

  // Initialize speech synthesis
  const initializeSpeech = useCallback(() => {
    return checkSupport();
  }, [checkSupport]);

  // Stop any current speech
  const stop = useCallback(() => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, []);

  // Speak text function
  const speak = useCallback((text: string, customOptions?: VoiceAssistantOptions) => {
    return new Promise<void>((resolve, reject) => {
      // Check if muted first
      if (isMuted) {
        console.debug('[VoiceAssistant] Speech blocked: muted');
        resolve(); // Resolve immediately when muted
        return;
      }

      if (!initializeSpeech()) {
        reject(new Error('Speech synthesis not supported'));
        return;
      }

      // Stop any current speech
      stop();
      setIsLoading(true);

      // Create utterance
      const utterance = new SpeechSynthesisUtterance(text);
      
      // Apply options
      const finalOptions = { ...memoizedOptions, ...customOptions };
      utterance.lang = finalOptions.lang || 'ar-SA'; // Arabic (Saudi Arabia)
      utterance.rate = finalOptions.rate || 0.8; // Slightly slower for better comprehension
      utterance.pitch = finalOptions.pitch || 1.0;
      utterance.volume = finalOptions.volume || 1.0;

      // Set up event handlers
      utterance.onstart = () => {
        setIsSpeaking(true);
        setIsLoading(false);
      };

      utterance.onend = () => {
        setIsSpeaking(false);
        setIsLoading(false);
        resolve();
      };

      utterance.onerror = (event) => {
        setIsSpeaking(false);
        setIsLoading(false);
        reject(new Error(`Speech synthesis error: ${event.error}`));
      };

      // Find Arabic voice if available
      const voices = window.speechSynthesis.getVoices();
      const arabicVoice = voices.find(voice => 
        voice.lang.startsWith('ar') || 
        voice.name.toLowerCase().includes('arabic') ||
        voice.name.toLowerCase().includes('saudi')
      );

      if (arabicVoice) {
        utterance.voice = arabicVoice;
      }

      // Speak the text
      try {
        window.speechSynthesis.speak(utterance);
      } catch (error) {
        setIsSpeaking(false);
        setIsLoading(false);
        reject(error);
      }
    });
  }, [memoizedOptions, initializeSpeech, stop, isMuted]);

  // Get available voices
  const getVoices = useCallback(() => {
    if (!isSupported) return [];
    return window.speechSynthesis.getVoices();
  }, [isSupported]);

  // Get Arabic voices specifically
  const getArabicVoices = useCallback(() => {
    return getVoices().filter(voice => 
      voice.lang.startsWith('ar') || 
      voice.name.toLowerCase().includes('arabic')
    );
  }, [getVoices]);

  return {
    speak,
    stop,
    isSupported,
    isSpeaking,
    isLoading,
    getVoices,
    getArabicVoices
  };
};

export default useVoiceAssistant;