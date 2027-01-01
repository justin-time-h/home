import React from 'react'
import { Link } from 'react-router-dom';

function OTHER(){
    return(
        <React.Fragment>
            <div className='pages-flex-container'>
                <h1>GRC</h1>
            </div>
            <div className="flex-container">
                <a className="cta-button" 
                target="_blank" 
                rel="noopener noreferrer">
                <Link className="cta-button" to='/other/sampleisp'>Sample Information Security Plan</Link>
                </a>
            </div>
        </React.Fragment>
    )
}

export default OTHER;