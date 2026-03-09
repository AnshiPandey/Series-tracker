import React from "react";
import { Link } from "react-router-dom"

function Header() {
    return(
        <div className="header">
            <nav className="headerContent">
                <ul className="headerList">

                    <li><Link to="/">HOME</Link></li>
                    <li><Link to="/discussion"> DISCUSSION</Link></li>
                    <li><Link to="/watchlist">MY WATCHLIST</Link></li>
                </ul>
            </nav>
        </div>
    )
}

export default Header;