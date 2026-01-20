import { User } from '@/types/social';
import { UserAvatar } from './UserAvatar';
import { FollowButton } from './FollowButton';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface SuggestedUsersProps {
  users: User[];
  onFollow: (userId: string) => void;
}

export function SuggestedUsers({ users, onFollow }: SuggestedUsersProps) {
  return (
    <Card className="shadow-card border-0">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold">Suggested for you</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {users.map((user) => (
          <div key={user.id} className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <UserAvatar src={user.avatar} name={user.displayName} size="sm" />
              <div className="min-w-0">
                <p className="font-medium text-sm truncate">{user.displayName}</p>
                <p className="text-xs text-muted-foreground truncate">@{user.username}</p>
              </div>
            </div>
            <FollowButton
              isFollowing={user.isFollowing || false}
              onToggle={() => onFollow(user.id)}
              size="sm"
            />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
