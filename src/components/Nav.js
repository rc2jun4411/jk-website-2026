//import { Link } from 'react-router-dom'; commented 2026-01-19 due to vercel deploy.
import './Nav.css'; // 必要ならCSSを分けてもOK
import { Link } from 'react-router-dom';

export default function Nav() {
  return (
    <nav className="nav">
      <ul>
        <li><a href="/">WebSite</a></li>
        <li><a href="/">TOP</a></li>
        <li><a href="/contact">CONTACT</a></li>

        <li> <Link to="/projects">Projects</Link> </li> {/* added 2026-01-20 */}

      </ul>
    </nav>
  );
}
