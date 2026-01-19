//import { Link } from 'react-router-dom';
import './Nav.css'; // 必要ならCSSを分けてもOK

export default function Nav() {
  return (
    <nav className="nav">
      <ul>
        <li><a href="/">WebSite</a></li>
        <li><a href="/">TOP</a></li>
        <li><a href="/contact">CONTACT</a></li>
      </ul>
    </nav>
  );
}
