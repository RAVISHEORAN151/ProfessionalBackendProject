import { MessageSquare } from "lucide-react";

import CommentItem from "./CommentItem";
import { EmptyState } from "../../components/ui";

export default function CommentList({
  comments = [],
  currentUser,
  editingId,
  isSubmitting,
  onEdit,
  onCancelEdit,
  onSubmitEdit,
  onDelete,
}) {
  if (!comments.length) {
    return (
      <EmptyState
        icon={MessageSquare}
        title="No comments yet"
        description="Be the first to share your thoughts on this video."
      />
    );
  }

  return (
    <div className="flex flex-col gap-5 sm:gap-6">
      {comments.map((comment) => (
        <CommentItem
          key={comment._id}
          comment={comment}
          currentUser={currentUser}
          isEditing={editingId === comment._id}
          isSubmitting={isSubmitting}
          onEdit={onEdit}
          onCancelEdit={onCancelEdit}
          onSubmitEdit={onSubmitEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}