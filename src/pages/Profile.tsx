import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Header } from '@/components/Header';
import { UserAvatar } from '@/components/UserAvatar';
import { FollowButton } from '@/components/FollowButton';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { currentUser, users, initialPosts } from '@/data/mockData';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, Grid3X3, Bookmark, Heart, Settings, MessageCircle } from 'lucide-react';

const Profile = () => {
  const { username } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();

  // Find user by username or default to current user
  const user = username
    ? users.find((u) => u.username === username) || currentUser
    : currentUser;
  const isCurrentUser = user.id === currentUser.id;

  const [isFollowing, setIsFollowing] = useState(user.isFollowing || false);
  const [followersCount, setFollowersCount] = useState(user.followersCount);

  // Get posts for this user
  const userPosts = initialPosts.filter((p) => p.userId === user.id);

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
    setFollowersCount(isFollowing ? followersCount - 1 : followersCount + 1);
    toast({
      title: isFollowing ? 'Unfollowed' : 'Following!',
      description: isFollowing
        ? `You unfollowed ${user.displayName}`
        : `You are now following ${user.displayName}`,
    });
  };

  const handleMessage = () => {
    toast({
      title: 'Messages',
      description: `Opening chat with ${user.displayName}...`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container max-w-4xl mx-auto px-4 py-6">
        {/* Back Button */}
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)} className="mb-4">
          <ArrowLeft className="h-5 w-5" />
        </Button>

        {/* Profile Header */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-8">
          <UserAvatar src={user.avatar} name={user.displayName} size="xl" />

          <div className="flex-1 text-center sm:text-left">
            <div className="flex flex-col sm:flex-row items-center gap-4 mb-4">
              <h1 className="text-2xl font-bold">{user.username}</h1>
              {isCurrentUser ? (
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => navigate('/settings')}>
                    Edit Profile
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => navigate('/settings')}>
                    <Settings className="h-5 w-5" />
                  </Button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <FollowButton isFollowing={isFollowing} onToggle={handleFollow} />
                  <Button variant="outline" onClick={handleMessage}>
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Message
                  </Button>
                </div>
              )}
            </div>

            {/* Stats */}
            <div className="flex justify-center sm:justify-start gap-8 mb-4">
              <div className="text-center">
                <span className="font-bold">{user.postsCount}</span>
                <p className="text-sm text-muted-foreground">posts</p>
              </div>
              <div className="text-center cursor-pointer hover:opacity-70">
                <span className="font-bold">{followersCount.toLocaleString()}</span>
                <p className="text-sm text-muted-foreground">followers</p>
              </div>
              <div className="text-center cursor-pointer hover:opacity-70">
                <span className="font-bold">{user.followingCount.toLocaleString()}</span>
                <p className="text-sm text-muted-foreground">following</p>
              </div>
            </div>

            {/* Bio */}
            <div>
              <p className="font-semibold">{user.displayName}</p>
              <p className="text-muted-foreground whitespace-pre-line">{user.bio}</p>
            </div>
          </div>
        </div>

        {/* Content Tabs */}
        <Tabs defaultValue="posts" className="w-full">
          <TabsList className="w-full justify-center border-b border-border rounded-none bg-transparent h-auto p-0">
            <TabsTrigger
              value="posts"
              className="flex items-center gap-2 px-6 py-3 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
            >
              <Grid3X3 className="h-4 w-4" />
              <span className="uppercase text-xs font-semibold tracking-wider">Posts</span>
            </TabsTrigger>
            {isCurrentUser && (
              <>
                <TabsTrigger
                  value="saved"
                  className="flex items-center gap-2 px-6 py-3 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
                >
                  <Bookmark className="h-4 w-4" />
                  <span className="uppercase text-xs font-semibold tracking-wider">Saved</span>
                </TabsTrigger>
                <TabsTrigger
                  value="liked"
                  className="flex items-center gap-2 px-6 py-3 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
                >
                  <Heart className="h-4 w-4" />
                  <span className="uppercase text-xs font-semibold tracking-wider">Liked</span>
                </TabsTrigger>
              </>
            )}
          </TabsList>

          <TabsContent value="posts" className="mt-6">
            {userPosts.length > 0 ? (
              <div className="grid grid-cols-3 gap-1">
                {userPosts.map((post) => (
                  <div
                    key={post.id}
                    className="aspect-square bg-muted relative group cursor-pointer overflow-hidden"
                    onClick={() => navigate('/')}
                  >
                    {post.image ? (
                      <img
                        src={post.image}
                        alt="Post"
                        className="w-full h-full object-cover group-hover:opacity-70 transition-opacity"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-4 bg-card">
                        <p className="text-sm text-center line-clamp-4">{post.content}</p>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6 text-white">
                      <span className="flex items-center gap-1">
                        <Heart className="h-5 w-5 fill-current" />
                        {post.likesCount}
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageCircle className="h-5 w-5 fill-current" />
                        {post.commentsCount}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
                <Grid3X3 className="h-16 w-16 mb-4 opacity-50" />
                <p className="text-lg font-medium">No Posts Yet</p>
                <p className="text-sm">When {isCurrentUser ? 'you share' : 'they share'} photos, they will appear here.</p>
              </div>
            )}
          </TabsContent>

          {isCurrentUser && (
            <>
              <TabsContent value="saved" className="mt-6">
                <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
                  <Bookmark className="h-16 w-16 mb-4 opacity-50" />
                  <p className="text-lg font-medium">No Saved Posts</p>
                  <p className="text-sm">Save posts to see them here.</p>
                </div>
              </TabsContent>

              <TabsContent value="liked" className="mt-6">
                <div className="grid grid-cols-3 gap-1">
                  {initialPosts
                    .filter((p) => p.isLiked)
                    .map((post) => (
                      <div
                        key={post.id}
                        className="aspect-square bg-muted relative group cursor-pointer overflow-hidden"
                        onClick={() => navigate('/')}
                      >
                        {post.image ? (
                          <img
                            src={post.image}
                            alt="Post"
                            className="w-full h-full object-cover group-hover:opacity-70 transition-opacity"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center p-4 bg-card">
                            <p className="text-sm text-center line-clamp-4">{post.content}</p>
                          </div>
                        )}
                      </div>
                    ))}
                </div>
              </TabsContent>
            </>
          )}
        </Tabs>
      </main>
    </div>
  );
};

export default Profile;
