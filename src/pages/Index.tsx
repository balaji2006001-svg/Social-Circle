import { useState } from 'react';
import { Header } from '@/components/Header';
import { CreatePost } from '@/components/CreatePost';
import { PostCard } from '@/components/PostCard';
import { UserProfileCard } from '@/components/UserProfileCard';
import { SuggestedUsers } from '@/components/SuggestedUsers';
import { currentUser, users, initialPosts } from '@/data/mockData';
import { Post, Comment } from '@/types/social';
import { useToast } from '@/hooks/use-toast';

const Index = () => {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [suggestedUsers, setSuggestedUsers] = useState(users.filter(u => u.id !== currentUser.id));
  const { toast } = useToast();

  const handleCreatePost = (content: string) => {
    const newPost: Post = {
      id: Date.now().toString(),
      userId: currentUser.id,
      user: currentUser,
      content,
      likesCount: 0,
      commentsCount: 0,
      isLiked: false,
      comments: [],
      createdAt: new Date(),
    };
    setPosts([newPost, ...posts]);
    toast({
      title: "Post created!",
      description: "Your post has been shared with your followers.",
    });
  };

  const handleLike = (postId: string) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          isLiked: !post.isLiked,
          likesCount: post.isLiked ? post.likesCount - 1 : post.likesCount + 1,
        };
      }
      return post;
    }));
  };

  const handleComment = (postId: string, content: string) => {
    const newComment: Comment = {
      id: Date.now().toString(),
      userId: currentUser.id,
      user: currentUser,
      content,
      createdAt: new Date(),
    };
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          comments: [...post.comments, newComment],
          commentsCount: post.commentsCount + 1,
        };
      }
      return post;
    }));
  };

  const handleFollow = (userId: string) => {
    setSuggestedUsers(suggestedUsers.map(user => {
      if (user.id === userId) {
        const isNowFollowing = !user.isFollowing;
        toast({
          title: isNowFollowing ? "Following!" : "Unfollowed",
          description: isNowFollowing 
            ? `You are now following ${user.displayName}` 
            : `You unfollowed ${user.displayName}`,
        });
        return {
          ...user,
          isFollowing: isNowFollowing,
          followersCount: isNowFollowing ? user.followersCount + 1 : user.followersCount - 1,
        };
      }
      return user;
    }));
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container max-w-6xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Sidebar - Profile */}
          <aside className="hidden lg:block lg:col-span-3 space-y-6">
            <div className="sticky top-24">
              <UserProfileCard user={currentUser} isCurrentUser />
            </div>
          </aside>

          {/* Main Feed */}
          <section className="lg:col-span-6 space-y-6">
            <CreatePost onPost={handleCreatePost} />
            
            <div className="space-y-4">
              {posts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  onLike={handleLike}
                  onComment={handleComment}
                />
              ))}
            </div>
          </section>

          {/* Right Sidebar - Suggestions */}
          <aside className="hidden lg:block lg:col-span-3 space-y-6">
            <div className="sticky top-24">
              <SuggestedUsers users={suggestedUsers} onFollow={handleFollow} />
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default Index;
