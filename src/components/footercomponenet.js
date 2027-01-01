import React from 'react'

function Footer(){
    return(
        <section className="site-footer">
            <a
                href="https://www.linkedin.com/in/justin-h-usc"
                className="cta-button"
                target="_blank"
                rel="noopener noreferrer"
            >
                LinkedIn
            </a>
            <a
                href="https://github.com/justin-time-h"
                className="cta-button"
                target="_blank"
                rel="noopener noreferrer"
            >
                Github
            </a>
            <a
                href="https://medium.com/@justhahn06"
                className="cta-button"
                target="_blank"
                rel="noopener noreferrer"
            >
                Medium
            </a>
            <a
                href="https://substack.com/@justintimeh"
                className="cta-button"
                target="_blank"
                rel="noopener noreferrer"
            >
                Substack
            </a>
        </section>
    )
}

export default Footer;