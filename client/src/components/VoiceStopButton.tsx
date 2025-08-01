import { Button } from '@/components/ui/button';
import { Volume2 } from 'lucide-react';
import { useVoiceAssistant } from '@/hooks/useVoiceAssistant';
import { cn } from '@/lib/utils';

interface VoiceStopButtonProps {
  className?: string;
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  size?: 'sm' | 'md' | 'lg';
}

const VoiceStopButton = ({ 
  className, 
  position = 'top-right',
  size = 'sm'
}: VoiceStopButtonProps) => {
  const { isSpeaking, stop } = useVoiceAssistant();
  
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

  const handleClick = () => {
    console.log('Stop voice button clicked. Speaking state:', isSpeaking);
    if (isSpeaking) {
      stop();
      console.log('Voice stopped');
    }
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={handleClick}
      className={cn(
        positionClasses[position],
        sizeClasses[size],
        'rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm shadow-md hover:bg-white dark:hover:bg-slate-800 border border-gray-200 dark:border-slate-700 z-50 transition-all duration-200',
        isSpeaking ? 'text-red-500 hover:text-red-600' : 'text-blue-500 hover:text-blue-600',
        className
      )}
      title={isSpeaking ? 'إيقاف الصوت' : 'تشغيل الصوت'}
    >
      {isSpeaking ? (
        <span className={cn(iconSizeClasses[size], 'flex items-center justify-center')}>⏹️</span>
      ) : (
        <span className={cn(iconSizeClasses[size], 'flex items-center justify-center')}>🔊</span>
      )}
    </Button>
  );
};

export default VoiceStopButton;