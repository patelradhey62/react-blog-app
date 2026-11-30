import { useContext } from 'react';
import { Link } from 'react-router';
import { AuthContext } from '../context/AuthContext';
import './HomePage.css';

function HomePage() {
  const { isLoggedIn, user } = useContext(AuthContext);

  return (
    <section className="home-hero">
      <h1>Welcome to My Blog</h1>
      <p className="home-tagline">
        {isLoggedIn
          ? `Welcome back, ${user.username}! Jump into the latest posts and join the conversation.`
          : 'A place to read posts, meet the authors, and share your thoughts. Log in to join the conversation.'}
      </p>

      <div className="home-buttons">
        <Link to="/posts" className="home-btn home-btn-primary">Explore Blog</Link>
        {!isLoggedIn && (
          <Link to="/login" className="home-btn home-btn-secondary">Login</Link>
        )}
      </div>

      <div className="home-features">
        <div className="home-feature">
          <h3>📖 Read</h3>
          <p>Browse every post and see who wrote it.</p>
        </div>
        <div className="home-feature">
          <h3>💬 Comment</h3>
          <p>Log in to leave your own comment on any post.</p>
        </div>
        <div className="home-feature">
          <h3>🌙 Your Style</h3>
          <p>Switch between light and dark mode anytime.</p>
        </div>
      </div>
    </section>
  );
}

export default HomePage;