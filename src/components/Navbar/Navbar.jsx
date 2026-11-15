import { useContext } from 'react';
import { Link } from 'react-router';
import { ThemeContext } from '../../context/ThemeContext';
import { posts } from '../../data/blogData';

function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <nav className="navbar">
      <Link to="/">Blog Posts</Link>
      {posts.map((post) => (
        <Link key={post.id} to={`/posts/${post.id}`}>
          Post {post.id}
        </Link>
      ))}
      <Link to="/contact">Contact</Link>
      <button type="button" className="theme-toggle" onClick={toggleTheme}>
        {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
      </button>
    </nav>
  );
}

export default Navbar;