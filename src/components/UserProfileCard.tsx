import { User } from '@/types/social';
import { UserAvatar } from './UserAvatar';
import { FollowButton } from './FollowButton';
import { Card, CardContent } from '@/components/ui/card';

interface UserProfileCardProps {
  user: User;
  isCurrentUser?: boolean;
  onFollow?: () => void;
}

export function UserProfileCard({ user, isCurrentUser = false, onFollow }: UserProfileCardProps) {
  return (
    <Card className="shadow-card border-0 overflow-hidden">
      <div className="h-20 gradient-primary opacity-90" />
      <CardContent className="pt-0 px-4 pb-4 -mt-10">
        <div className="flex items-end justify-between mb-3">
          <UserAvatar
            src={user.avatar}
            name={user.displayName}
            size="xl"
            className="ring-4 ring-card"
          />
          {!isCurrentUser && onFollow && (
            <FollowButton
              isFollowing={user.isFollowing || false}
              onToggle={onFollow}
            />
          )}
        </div>
        
        <div className="space-y-2">
          <div>
            <h2 className="text-xl font-bold text-foreground">{user.displayName}</h2>
            <p className="text-sm text-muted-foreground">@{user.username}</p>
          </div>
          
          <p className="text-sm text-foreground/80">{user.bio}</p>
          
          <div className="flex gap-4 pt-2">
            <div className="text-center">
              <p className="font-bold text-foreground">{user.postsCount}</p>
              <p className="text-xs text-muted-foreground">Posts</p>
            </div>
            <div className="text-center">
              <p className="font-bold text-foreground">{user.followersCount.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">Followers</p>
            </div>
            <div className="text-center">
              <p className="font-bold text-foreground">{user.followingCount}</p>
              <p className="text-xs text-muted-foreground">Following</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
