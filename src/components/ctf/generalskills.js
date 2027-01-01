import React from 'react'
import { Link } from 'react-router-dom';

function GENSKILLS(){
    return(
        <React.Fragment>
            <div className='pages-flex-container'>
                <h1>Challenges</h1>
            </div>
            <div className="pages-button-container">
                <a className="cta-button" 
                target="_blank" 
                rel="noopener noreferrer">
                <Link className="cta-button" to='/generalskills/undo'>Undo</Link>
                </a>
            </div>
        </React.Fragment>
    )
}

export default GENSKILLS;