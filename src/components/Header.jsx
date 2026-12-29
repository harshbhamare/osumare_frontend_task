import logo from '../assets/osumare-logo.webp';
import Button from './Button';
import './Header.css';

function Header() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a href="#top" className="site-header__brand" aria-label="Osumare home">
          <img
            src={logo}
            alt="Osumare"
            width="172"
            height="100"
            decoding="async"
            className="site-header__logo"
          />
        </a>
        <nav aria-label="Primary navigation">
          <Button href="#contact" variant="outline" size="sm">
            Contact us
          </Button>
        </nav>
      </div>
    </header>
  );
}

export default Header;
