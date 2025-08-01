import { Button } from '@/components/ui/button';
import { Volume2, VolumeX } from 'lucide-react';
import { useMuteState } from '@/hooks/useMuteState';
import { cn } from '@/lib/utils';

interface VoiceMuteButtonProps {
  className?: string;
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  size?: 'sm' | 'md' | 'lg';
}

const VoiceMuteButton = ({ 
  className, 
  position = 'top-right',
  size = 'sm'
}: VoiceMuteButtonProps) => {
  const { isMuted, toggleMute } = useMuteState();
  
  console.debug('[VoiceMuteButton] Current mute state:', isMuted);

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
    console.log('Mute button clicked. Current state:', isMuted);
    toggleMute();
    console.log('Mute state after toggle should be:', !isMuted);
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
        isMuted ? 'text-red-500 hover:text-red-600' : 'text-blue-500 hover:text-blue-600',
        className
      )}
      title={isMuted ? 'تشغيل الصوت' : 'كتم الصوت'}
    >
      {isMuted ? (
        <VolumeX className={iconSizeClasses[size]} />
      ) : (
        <Volume2 className={iconSizeClasses[size]} />
      )}
    </Button>
  );
};

export default VoiceMuteButton;