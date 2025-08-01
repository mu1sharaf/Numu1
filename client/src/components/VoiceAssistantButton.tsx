import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Volume2, VolumeX, Loader2 } from 'lucide-react';
import { useVoiceAssistant } from '@/hooks/useVoiceAssistant';
import { useMuteState } from '@/hooks/useMuteState';
import { cn } from '@/lib/utils';

interface VoiceAssistantButtonProps {
  text: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'ghost' | 'outline';
  showText?: boolean;
  disabled?: boolean;
}

const VoiceAssistantButton = ({
  text,
  className,
  size = 'sm',
  variant = 'ghost',
  showText = false,
  disabled = false
}: VoiceAssistantButtonProps) => {
  const { speak, stop, isSupported, isSpeaking, isLoading } = useVoiceAssistant({
    lang: 'ar-SA',
    rate: 0.8,
    pitch: 1.0,
    volume: 1.0
  });
  const { isMuted } = useMuteState();
  const [hasInteracted, setHasInteracted] = useState(false);

  const handleClick = async () => {
    try {
      if (!hasInteracted) {
        setHasInteracted(true);
      }

      if (isSpeaking) {
        stop();
      } else if (!isMuted) {
        await speak(text);
      }
    } catch (error) {
      console.error('Voice assistant error:', error);
      // Could add toast notification here if needed
    }
  };

  if (!isSupported || isMuted) {
    return null; // Don't show button if speech synthesis isn't supported or is muted
  }

  // Determine size classes
  const sizeClasses = size === 'sm' ? 'h-8 w-8' : size === 'md' ? 'h-10 w-10' : 'h-12 w-12';
  const iconSizeClasses = size === 'sm' ? 'w-4 h-4' : size === 'md' ? 'w-5 h-5' : 'w-6 h-6';

  // Determine which icon to show
  let IconComponent = Volume2;
  let iconClasses = iconSizeClasses;
  
  if (isLoading) {
    IconComponent = Loader2;
    iconClasses = iconSizeClasses + ' animate-spin';
  } else if (isSpeaking) {
    IconComponent = VolumeX;
  }

  return (
    <Button
      variant={variant}
      size="sm"
      onClick={handleClick}
      disabled={disabled || isLoading}
      className={cn(
        sizeClasses,
        'rounded-full',
        'hover:bg-blue-50 dark:hover:bg-blue-900/20',
        'text-blue-600 dark:text-blue-400',
        'transition-all duration-200',
        isSpeaking && 'bg-blue-100 dark:bg-blue-900/30',
        className
      )}
      title={isSpeaking ? 'إيقاف التشغيل' : 'استمع للشرح'}
    >
      <IconComponent className={iconClasses} />
      {showText && (
        <span className="mr-2 text-sm">
          {isSpeaking ? 'إيقاف' : 'استمع'}
        </span>
      )}
    </Button>
  );
};

export default VoiceAssistantButton;