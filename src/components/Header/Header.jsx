import './Header.css';
import logo from '../../assets/logo.png';
import Navbar from '../Navbar/Navbar';

function Header() {
  return (
    <header className="header">
      <div className="header-top">
        <img src={logo} alt="My Blog logo" className="header-logo" />
        <h1 className="header-title">My Blog</h1>
      </div>
      <Navbar />
    </header>
  );
}

export default Header;