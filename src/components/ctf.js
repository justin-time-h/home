import React from 'react'
import { Link } from 'react-router-dom';

function CTF(){
    return(
        <React.Fragment>
            <div className='pages-flex-container'>
                <h1>PicoCTF / CyLab</h1>
            </div>
            <div className="flex-container">
                <a className="cta-button" 
                target="_blank" 
                rel="noopener noreferrer">
                <Link className="cta-button" to='/webexploitations'>Web Exploitations</Link>
                </a>
                <a className="cta-button" 
                target="_blank" 
                rel="noopener noreferrer">
                <Link className="cta-button" to='/cryptography'>Cryptography</Link>
                </a>
                <a className="cta-button" 
                target="_blank" 
                rel="noopener noreferrer">
                <Link className="cta-button" to='/reverseengineering'>Reverse Engineering</Link>
                </a>
                <a className="cta-button" 
                target="_blank" 
                rel="noopener noreferrer">
                <Link className="cta-button" to='/forensics'>Forensics</Link>
                </a>
            </div>
            <div className='flex-container'>
                <a className="cta-button" 
                target="_blank" 
                rel="noopener noreferrer">
                <Link className="cta-button" to='/generalskills'>General Skills</Link>
                </a>
                <a className="cta-button" 
                target="_blank" 
                rel="noopener noreferrer">
                <Link className="cta-button" to='/binaryexploitation'>Binary Exploitation</Link>
                </a>
                <a className="cta-button" 
                target="_blank" 
                rel="noopener noreferrer">
                <Link className="cta-button" to='/blockchain'>Blockchain</Link>
                </a>
                <a className="cta-button" 
                target="_blank" 
                rel="noopener noreferrer">
                <Link className="cta-button" to='/artificialintelligence'>Artificial Intelligence</Link>
                </a>
            </div>
            <div className='flex-container'></div>
            <div className='flex-container'></div>
            <div className='flex-container'></div>
        </React.Fragment>
    )
}

export default CTF;