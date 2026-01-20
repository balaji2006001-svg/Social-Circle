import { useState } from 'react';
import { UserAvatar } from './UserAvatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Image, Send, Sparkles } from 'lucide-react';
import { currentUser } from '@/data/mockData';

interface CreatePostProps {
  onPost: (content: string) => void;
}

export function CreatePost({ onPost }: CreatePostProps) {
  const [content, setContent] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (content.trim()) {
      onPost(content.trim());
      setContent('');
      setIsFocused(false);
    }
  };

  return (
    <Card className="shadow-card border-0 overflow-hidden">
      <CardContent className="p-4">
        <form onSubmit={handleSubmit}>
          <div className="flex gap-3">
            <UserAvatar src={currentUser.avatar} name={currentUser.displayName} />
            <div className="flex-1 space-y-3">
              <Textarea
                placeholder="What's on your mind?"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                onFocus={() => setIsFocused(true)}
                className="min-h-[80px] resize-none rounded-xl bg-secondary/50 border-0 focus-visible:ring-1 text-base"
              />
              {(isFocused || content) && (
                <div className="flex items-center justify-between animate-fade-in">
                  <div className="flex gap-2">
                    <Button type="button" variant="ghost" size="iconSm" className="text-muted-foreground hover:text-primary">
                      <Image className="h-5 w-5" />
                    </Button>
                    <Button type="button" variant="ghost" size="iconSm" className="text-muted-foreground hover:text-primary">
                      <Sparkles className="h-5 w-5" />
                    </Button>
                  </div>
                  <Button
                    type="submit"
                    variant="gradient"
                    size="sm"
                    disabled={!content.trim()}
                    className="px-6"
                  >
                    <Send className="h-4 w-4 mr-1" />
                    Post
                  </Button>
                </div>
              )}
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
