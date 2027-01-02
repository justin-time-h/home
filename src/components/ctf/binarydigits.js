import React from 'react'
import { Link } from 'react-router-dom';

function BINDIGITS(){
    return(
        <React.Fragment>
             <div className='cve-header-cont'> 
                <h1 className='cve-h1'>Binary Digits</h1>
                <p className='cve-h1-p'>Easy</p>
                <p className='cve-h1-p'>by Yahaya Meddy</p>
            </div>
            <div className='cve-body-cont'>
                <h2 className='cve-h2'>Question</h2>
                <p className='cve-body-p'>This file doesn't look like much...just a bunch of 1s and 0s. But maybe it's not just random noise.
                    Can you recover anything meaningful from this?
                </p>
                <h2 className='cve-h2'>Solution</h2>
                <p className='cve-body-p'>1. Download and open the challenge file, which reveals tons of binary digits
                </p>
                <div className="cve-img-cont">
                    <img height={600} width={1200} src={`${process.env.PUBLIC_URL}/images/binarydigits/bin1.png`} alt='bin1'/>
                </div>
                <p className='cve-body-p'>2. Copy the text, navigate to CyberChef, and use the Magic Tool to decode the hidden message
                </p>
                <div className="cve-img-cont">
                    <img height={800} width={1200} src={`${process.env.PUBLIC_URL}/images/binarydigits/bin2.png`} alt='bin2'/>
                </div>
                <p className='cve-body-p'>3. After decryption, CyberChef reveals the hidden flag for the challenge within the binary
                </p>
                <div className="cve-img-cont">
                    <img height={800} width={1200} src={`${process.env.PUBLIC_URL}/images/binarydigits/bin3.png`} alt='bin3'/>
                    <img height={150} width={500} src={`${process.env.PUBLIC_URL}/images/binarydigits/bin4.png`} alt='bin4'/>
                </div>
            </div>
        </React.Fragment>
    )
}

export default BINDIGITS;