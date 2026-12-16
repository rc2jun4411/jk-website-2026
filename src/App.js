// C:\Users\rc2ju\Desktop\www\NEXTJS_working\jk-website-2026\src\App.js
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Nav from './components/Nav';
import Header from './components/Header';
import Footer from './components/Footer';
import Contact from './pages/Contact';
import Projects from './pages/Projects'; // added 2026-01-20

function App() {
  return (
    <Router>
      <div className="App">
        <Nav />
        <Header />

        <Routes>
          <Route
            path="/"
            element={
              <main className="content">
                <h2>websiteの最新情報</h2>
                <p>最新の情報をご案内します。</p>
              </main>
            }
          />
          <Route path="/contact" element={<Contact />} />
          <Route path="/projects" element={<Projects />} /> {/* added 2026-01-20 */}
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
