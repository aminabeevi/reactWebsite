import React from 'react'
import { Link } from 'react-router-dom'
import "./Header.css"
const Header = () => {
  return (
    <div>
        <nav className="navbar navbar-expand-lg bg-body-teritiary">
  <div className="container-fluid">
    <a className="navbar-brand" href="#"></a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav">
        <li className="nav-item">
          <Link to={'/'} className="nav-link active" aria-current="page" href="#">Home</Link>
        </li>
        <li className="nav-item">
          <Link to={'/about'} className="nav-link" href="#">About</Link>
        </li>
        <li className="nav-item">
          <Link to={'/features'} className="nav-link" href="#">Features</Link>
        </li>
         <li className="nav-item">
          <Link to={'/history'} className="nav-link" href="#">History</Link>
        </li>
         <li className="nav-item">
          <Link to={'/advantages'} className="nav-link" href="#">Advantages</Link>
        </li>
      </ul>
    </div>
  </div>
</nav>
    </div>
  )
}

export default Header