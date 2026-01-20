import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { UserAvatar } from './UserAvatar';
import { Button } from '@/components/ui/button';
import { SearchModal } from './SearchModal';
import { NotificationsPanel } from './NotificationsPanel';
import { Home, Search, Settings } from 'lucide-react';
import { currentUser, initialNotifications, users } from '@/data/mockData';
import { Notification } from '@/types/social';
import { useToast } from '@/hooks/use-toast';

export function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);

  const handleMarkAsRead = (id: string) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, isRead: true })));
    toast({
      title: 'All caught up!',
      description: 'All notifications marked as read.',
    });
  };

  const handleFollow = (userId: string) => {
    const user = users.find((u) => u.id === userId);
    if (user) {
      toast({
        title: user.isFollowing ? 'Unfollowed' : 'Following!',
        description: user.isFollowing
          ? `You unfollowed ${user.displayName}`
          : `You are now following ${user.displayName}`,
      });
    }
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border/50">
        <div className="container max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo */}
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => navigate('/')}
          >
            <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center shadow-sm">
              <span className="text-lg font-bold text-primary-foreground">S</span>
            </div>
            <span className="text-xl font-bold text-gradient hidden sm:inline">Social</span>
          </div>

          {/* Navigation */}
          <nav className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className={location.pathname === '/' ? 'text-primary' : 'text-muted-foreground hover:text-primary'}
              onClick={() => navigate('/')}
            >
              <Home className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-primary"
              onClick={() => setIsSearchOpen(true)}
            >
              <Search className="h-5 w-5" />
            </Button>
            <NotificationsPanel
              notifications={notifications}
              onMarkAsRead={handleMarkAsRead}
              onMarkAllAsRead={handleMarkAllAsRead}
            />
            <Button
              variant="ghost"
              size="icon"
              className={location.pathname === '/settings' ? 'text-primary' : 'text-muted-foreground hover:text-primary'}
              onClick={() => navigate('/settings')}
            >
              <Settings className="h-5 w-5" />
            </Button>
          </nav>

          {/* User */}
          <div
            className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => navigate('/profile')}
          >
            <div className="hidden sm:block text-right">
              <p className="text-sm font-medium">{currentUser.displayName}</p>
              <p className="text-xs text-muted-foreground">@{currentUser.username}</p>
            </div>
            <UserAvatar src={currentUser.avatar} name={currentUser.displayName} />
          </div>
        </div>
      </header>

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onFollow={handleFollow}
      />
    </>
  );
}
