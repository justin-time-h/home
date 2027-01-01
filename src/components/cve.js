import React from 'react'
import { Link } from 'react-router-dom';

function CVE(){
    return(
        <React.Fragment>
            <div className='pages-flex-container'>
                <h1>Wavelog</h1>
            </div>
            <div className="pages-button-container">
                <a className="cta-button" 
                target="_blank" 
                rel="noopener noreferrer">
                <Link className="cta-button" to='/GHSA-pj37-xcvq-g74m'>GHSA-pj37-xcvq-g74m</Link>
                </a>
            </div>
            <div className='flex-container'></div>
            <div className='flex-container'></div>
            <div className='flex-container'></div>
            <div className='flex-container'></div>
            <div className='flex-container'></div>
        </React.Fragment>
    )
}

export default CVE;