import { useState } from 'react';

function CommentForm({ onAddComment, username }) {
  const [comment, setComment] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedComment = comment.trim();
    if (!trimmedComment) return;
    onAddComment(username, trimmedComment);
    setComment('');
  };

  return (
    <form className="comment-form" onSubmit={handleSubmit}>
      <p className="commenting-as">
        Commenting as <strong>{username}</strong>
      </p>
      <input
        type="text"
        className="comment-input"
        placeholder="Add a comment"
        aria-label="Comment"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />
      <button type="submit" className="comment-button">
        Submit
      </button>
    </form>
  );
}

export default CommentForm;