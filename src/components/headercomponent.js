import React from 'react'
import { Link } from 'react-router-dom';

function Header(){
    return(
        <header className="site-header">
            <nav>
                <ul>
                    <li><Link to="/home" className="nav_link">home</Link></li>
                    <li><Link to="/ctf" className="nav_link">ctf</Link></li>
                    <li><Link to="/cve" className="nav_link">cve</Link></li>
                    <li><Link to="/other" className="nav_link">other</Link></li>
                </ul>
            </nav>
        </header>
    )
}

export default Header;