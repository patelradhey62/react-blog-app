import { useState, useContext } from 'react';
import { useNavigate } from 'react-router';
import { AuthContext } from '../context/AuthContext';
import './LoginPage.css';

const DEMO_USERNAME = 'student';
const DEMO_PASSWORD = 'password123';

function LoginPage() {
  const { user, isLoggedIn, login, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (username.trim() === '' || password === '') {
      setError('Please enter both a username and a password.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (username.trim() !== DEMO_USERNAME || password !== DEMO_PASSWORD) {
      setError('Invalid username or password.');
      return;
    }

    setError('');
    login(username.trim());
    navigate('/posts');
  };

  if (isLoggedIn) {
    return (
      <div className="login-card">
        <h2>You are logged in</h2>
        <p>Signed in as <strong>{user.username}</strong>.</p>
        <button type="button" className="login-button" onClick={logout}>
          Log out
        </button>
      </div>
    );
  }

  return (
    <div className="login-card">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div className="login-field">
          <label htmlFor="username">Username</label>
          <input
            id="username"
            name="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div className="login-field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        {error && <p className="error-message">{error}</p>}
        <button type="submit" className="login-button">Login</button>
      </form>
      <p className="login-hint">
        Demo login: username <strong>student</strong>, password <strong>password123</strong>
      </p>
    </div>
  );
}

export default LoginPage;