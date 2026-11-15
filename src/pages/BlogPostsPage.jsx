import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import axios from 'axios';

function BlogPostsPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    axios
      .get('https://jsonplaceholder.typicode.com/posts')
      .then((response) => setPosts(response.data))
      .catch((error) => {
        console.error('Error fetching posts:', error);
        setError('Could not load the blog posts. Please try again later.');
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="post-card">
      <h2>All Blog Posts</h2>
      {loading && <p>Loading posts...</p>}
      {error && <p className="error-message">{error}</p>}
      <ul className="post-list">
        {posts.map((post) => (
          <li key={post.id} className="post-item">
            <Link to={`/posts/${post.id}`}>{post.title}</Link>
            <p>{post.body.slice(0, 80)}...</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default BlogPostsPage;