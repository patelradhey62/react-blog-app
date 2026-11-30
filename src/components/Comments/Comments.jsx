import { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router';
import axios from 'axios';
import CommentForm from '../CommentForm/CommentForm';
import { AuthContext } from '../../context/AuthContext';
import './Comments.css';

function Comments() {
  const { id } = useParams();
  const { user, isLoggedIn } = useContext(AuthContext);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    axios
      .get(`https://jsonplaceholder.typicode.com/posts/${id}/comments`)
      .then((response) => setComments(response.data))
      .catch((error) => {
        console.error('Error fetching comments:', error);
        setError('Could not load the comments. Please try again later.');
      })
      .finally(() => setLoading(false));
  }, [id]);

  const addComment = (name, text) => {
    axios
      .post(`https://jsonplaceholder.typicode.com/posts/${id}/comments`, {
        name: name,
        body: text,
      })
      .then((response) => {
        const newComment = { ...response.data, id: Date.now() };
        setComments([newComment, ...comments]);
        setError('');
      })
      .catch((error) => {
        console.error('Error posting comment:', error);
        setError('Could not post your comment. Please try again.');
      });
  };

  return (
    <section className="comments">
      <h3 className="comments-title">Comments</h3>

      {isLoggedIn ? (
        <CommentForm onAddComment={addComment} username={user.username} />
      ) : (
        <p className="login-message">
          Please <Link to="/login">log in</Link> to leave a comment.
        </p>
      )}

      {error && <p className="error-message">{error}</p>}

      <h4 className="comments-subtitle">Existing Comments:</h4>
      {loading ? (
        <p>Loading comments...</p>
      ) : comments.length === 0 ? (
        <p>No comments yet. Be the first to comment!</p>
      ) : (
        <ul className="comment-list">
          {comments.map((comment) => (
            <li key={comment.id} className="comment-item">
              <p className="comment-name">{comment.name}</p>
              <p className="comment-text">{comment.body}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default Comments;