import { useState } from 'react';
import './BlogPost.css';

function BlogPost({ title, content, author, date }) {
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);

  const handleLike = () => {
    setLikes(liked ? likes - 1 : likes + 1);
    setLiked(!liked);
  };

  return (
    <article className="blog-post">
      <h2 className="post-title">{title}</h2>
      <p className="post-content">{content}</p>
      <p className="post-meta">
        <strong>Author:</strong> {author}
      </p>
      <p className="post-meta">
        <strong>Date:</strong> {date}
      </p>
      <button
        type="button"
        className={`like-button ${liked ? 'liked' : ''}`}
        onClick={handleLike}
      >
        {liked ? '❤️' : '🤍'} {likes} {likes === 1 ? 'Like' : 'Likes'}
      </button>
    </article>
  );
}

export default BlogPost;