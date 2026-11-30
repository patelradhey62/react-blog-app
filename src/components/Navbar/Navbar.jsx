import { useContext } from 'react';
import { Link } from 'react-router';
import { ThemeContext } from '../../context/ThemeContext';
import { AuthContext } from '../../context/AuthContext';
import { posts } from '../../data/blogData';

function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { user, isLoggedIn, logout } = useContext(AuthContext);

  return (
    <nav className="navbar">
      <Link to="/">Home</Link>
      <Link to="/posts">Blog Posts</Link>
      {posts.map((post) => (
        <Link key={post.id} to={`/posts/${post.id}`}>
          Post {post.id}
        </Link>
      ))}
      <Link to="/contact">Contact</Link>
      {isLoggedIn ? (
        <>
          <span>Hi, {user.username}</span>
          <button type="button" className="theme-toggle" onClick={logout}>
            Logout
          </button>
        </>
      ) : (
        <Link to="/login">Login</Link>
      )}
      <button type="button" className="theme-toggle" onClick={toggleTheme}>
        {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
      </button>
    </nav>
  );
}

export default Navbar;