import { Button } from '@/components/ui/button';
import { Volume2 } from 'lucide-react';
import { useVoiceAssistant } from '@/hooks/useVoiceAssistant';
import { cn } from '@/lib/utils';

interface VoiceStopButtonProps {
  className?: string;
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  size?: 'sm' | 'md' | 'lg';
  text?: string; // Text to speak when play button is clicked
}

const VoiceStopButton = ({ 
  className, 
  position = 'top-right',
  size = 'sm',
  text = 'مرحبا بك في سمارت فاي' // Default Arabic text
}: VoiceStopButtonProps) => {
  const { isSpeaking, stop, speak } = useVoiceAssistant({
    lang: 'ar-SA',
    rate: 0.8,
    pitch: 1.0,
    volume: 1.0
  });
  
  console.debug('[VoiceStopButton] Current speaking state:', isSpeaking);

  const positionClasses = {
    'top-left': 'absolute top-4 left-4',
    'top-right': 'absolute top-4 right-4',
    'bottom-left': 'absolute bottom-4 left-4',
    'bottom-right': 'absolute bottom-4 right-4'
  };

  const sizeClasses = {
    'sm': 'h-8 w-8',
    'md': 'h-10 w-10', 
    'lg': 'h-12 w-12'
  };

  const iconSizeClasses = {
    'sm': 'w-4 h-4',
    'md': 'w-5 h-5',
    'lg': 'w-6 h-6'
  };

  const handleClick = async () => {
    console.log('Voice control button clicked. Speaking state:', isSpeaking);
    
    if (isSpeaking || window.speechSynthesis.speaking) {
      // Force stop any current speech
      stop();
      console.log('Voice stopped forcefully');
    } else {
      // Start speaking the provided text
      try {
        await speak(text);
        console.log('Voice started');
      } catch (error) {
        console.error('Error starting voice:', error);
      }
    }
  };

  // Determine if currently speaking (check both state and actual browser API)
  const actuallySppeaking = isSpeaking || window.speechSynthesis.speaking;

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={handleClick}
      className={cn(
        "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium",
        "ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        "disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
        "px-3 rounded-full backdrop-blur-sm shadow-md border z-50 transition-all duration-200",
        positionClasses[position],
        sizeClasses[size],
        actuallySppeaking 
          ? "bg-red-100/80 dark:bg-red-900/80 hover:bg-red-200 dark:hover:bg-red-800 border-red-200 dark:border-red-700 text-red-600 hover:text-red-700" 
          : "bg-white/80 dark:bg-slate-800/80 hover:bg-white dark:hover:bg-slate-800 border-gray-200 dark:border-slate-700 text-blue-500 hover:text-blue-600",
        className
      )}
      title={actuallySppeaking ? 'إيقاف الصوت' : 'تشغيل الصوت'}
    >
      {actuallySppeaking ? (
        <span className="w-4 h-4 flex items-center justify-center text-lg pl-[0px] pr-[0px] ml-[0px] mr-[0px] mt-[0px] mb-[0px] pt-[0px] pb-[0px] text-center text-[#ffffff]">🛑</span>
      ) : (
        <span className={cn(iconSizeClasses[size], 'flex items-center justify-center text-lg')}>🔊</span>
      )}
    </Button>
  );
};

export default VoiceStopButton;