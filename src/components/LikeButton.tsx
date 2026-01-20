import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LikeButtonProps {
  isLiked: boolean;
  likesCount: number;
  onToggle: () => void;
}

export function LikeButton({ isLiked, likesCount, onToggle }: LikeButtonProps) {
  const [isAnimating, setIsAnimating] = useState(false);

  const handleClick = () => {
    setIsAnimating(true);
    onToggle();
    setTimeout(() => setIsAnimating(false), 300);
  };

  return (
    <Button
      variant={isLiked ? 'likeActive' : 'like'}
      size="sm"
      onClick={handleClick}
      className="gap-1.5"
    >
      <Heart
        className={cn(
          'h-5 w-5 transition-all duration-200',
          isLiked && 'fill-current',
          isAnimating && 'animate-like'
        )}
      />
      <span className="text-sm font-medium">{likesCount}</span>
    </Button>
  );
}
