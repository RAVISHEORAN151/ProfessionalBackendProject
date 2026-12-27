import { useState } from "react";
import { Send } from "lucide-react";
import { Avatar, Button, Card } from "../../components/ui";
import { fieldClass } from "../../components/ui/fieldClass";

export default function TweetForm({ user, onSubmit, isLoading = false }) {
  const [content, setContent] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    if (await onSubmit(content.trim())) setContent("");
  };

  return (
    <Card>
      <form onSubmit={submit} className="flex gap-3">
        <Avatar src={user?.avatar} name={user?.fullName} />
        <div className="min-w-0 flex-1">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={3}
            maxLength={280}
            aria-label="New post"
            placeholder="Share something with your community..."
            className={`${fieldClass} resize-none`}
          />
          <div className="mt-3 flex items-center justify-between">
            <span className="text-xs text-gray-400">{content.length}/280</span>
            <Button variant="action" type="submit" isLoading={isLoading} disabled={!content.trim()}>
              <Send size={16} /> Post
            </Button>
          </div>
        </div>
      </form>
    </Card>
  );
}