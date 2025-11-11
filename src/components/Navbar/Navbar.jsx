import './Navbar.css';

const Navbar = () => {
  return (
    <div className="nav-container">
        <div className="left">
            <h2>LLM</h2>
        </div>
        <nav className="center">
            <a>Portfolio</a>
            <a>Projects</a>
        </nav>
        <div className="right">
            <a>Github</a>
            <a>LinkedIn</a>
        </div>
    </div>
  )
}

export default Navbar;