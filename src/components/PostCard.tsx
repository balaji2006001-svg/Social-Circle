import { useState } from 'react';
import { Post } from '@/types/social';
import { UserAvatar } from './UserAvatar';
import { LikeButton } from './LikeButton';
import { CommentSection } from './CommentSection';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MessageCircle, Share2, MoreHorizontal } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { currentUser } from '@/data/mockData';
import { cn } from '@/lib/utils';

interface PostCardProps {
  post: Post;
  onLike: (postId: string) => void;
  onComment: (postId: string, content: string) => void;
}

export function PostCard({ post, onLike, onComment }: PostCardProps) {
  const [showComments, setShowComments] = useState(false);

  return (
    <Card className="shadow-card hover:shadow-elevated transition-shadow duration-300 overflow-hidden border-0 animate-slide-up">
      <CardContent className="p-0">
        {/* Header */}
        <div className="flex items-center justify-between p-4 pb-3">
          <div className="flex items-center gap-3">
            <UserAvatar src={post.user.avatar} name={post.user.displayName} />
            <div>
              <p className="font-semibold text-foreground">{post.user.displayName}</p>
              <p className="text-xs text-muted-foreground">
                @{post.user.username} · {formatDistanceToNow(post.createdAt, { addSuffix: true })}
              </p>
            </div>
          </div>
          <Button variant="ghost" size="iconSm">
            <MoreHorizontal className="h-5 w-5 text-muted-foreground" />
          </Button>
        </div>

        {/* Content */}
        <div className="px-4 pb-3">
          <p className="text-foreground/90 leading-relaxed">{post.content}</p>
        </div>

        {/* Image */}
        {post.image && (
          <div className="relative">
            <img
              src={post.image}
              alt="Post content"
              className="w-full h-auto max-h-[400px] object-cover"
            />
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-border/50">
          <div className="flex items-center gap-1">
            <LikeButton
              isLiked={post.isLiked}
              likesCount={post.likesCount}
              onToggle={() => onLike(post.id)}
            />
            <Button
              variant="like"
              size="sm"
              onClick={() => setShowComments(!showComments)}
              className={cn('gap-1.5', showComments && 'text-comment')}
            >
              <MessageCircle className="h-5 w-5" />
              <span className="text-sm font-medium">{post.commentsCount}</span>
            </Button>
          </div>
          <Button variant="ghost" size="iconSm">
            <Share2 className="h-5 w-5 text-muted-foreground" />
          </Button>
        </div>

        {/* Comments Section */}
        {showComments && (
          <div className="px-4 pb-4 pt-2 border-t border-border/50 bg-secondary/20">
            <CommentSection
              comments={post.comments}
              onAddComment={(content) => onComment(post.id, content)}
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
