import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { UserPlus, UserCheck } from 'lucide-react';

interface FollowButtonProps {
  isFollowing: boolean;
  onToggle: () => void;
  size?: 'sm' | 'default';
}

export function FollowButton({ isFollowing, onToggle, size = 'default' }: FollowButtonProps) {
  const [isHovering, setIsHovering] = useState(false);

  return (
    <Button
      variant={isFollowing ? 'followOutline' : 'follow'}
      size={size}
      onClick={onToggle}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className="min-w-[100px] transition-all duration-200"
    >
      {isFollowing ? (
        <>
          <UserCheck className="h-4 w-4" />
          {isHovering ? 'Unfollow' : 'Following'}
        </>
      ) : (
        <>
          <UserPlus className="h-4 w-4" />
          Follow
        </>
      )}
    </Button>
  );
}
