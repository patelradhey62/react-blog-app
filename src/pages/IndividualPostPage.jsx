import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router';
import axios from 'axios';
import Comments from '../components/Comments/Comments';

function IndividualPostPage() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    axios
      .get(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then((response) => setPost(response.data))
      .catch((error) => {
        console.error('Error fetching post:', error);
        setError('Could not load this post. Please try again later.');
      });
  }, [id]);

  useEffect(() => {
    if (post) {
      axios
        .get(`https://jsonplaceholder.typicode.com/users/${post.userId}`)
        .then((response) => setUser(response.data))
        .catch((error) => console.error('Error fetching user:', error));
    }
  }, [post]);

  if (error) {
    return (
      <div className="post-card">
        <Link to="/posts">← Back to all posts</Link>
        <p className="error-message">{error}</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="post-card">
        <Link to="/posts">← Back to all posts</Link>
        <p>Loading post...</p>
      </div>
    );
  }

  return (
    <div className="post-card">
      <Link to="/posts">← Back to all posts</Link>
      <h2>{post.title}</h2>
      <p>{post.body}</p>
      {user && (
        <div className="author-box">
          <p>
            <strong>Author:</strong> {user.name}
          </p>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
        </div>
      )}
      <Comments />
    </div>
  );
}

export default IndividualPostPage;