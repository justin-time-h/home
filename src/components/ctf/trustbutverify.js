import React from 'react'
import { Link } from 'react-router-dom';

function TRUSTBUTVERIFY(){
    return(
        <React.Fragment>
             <div className='cve-header-cont'> 
                <h1 className='cve-h1'>Trust But Verify</h1>
                <p className='cve-h1-p'>Easy</p>
                <p className='cve-h1-p'>by LT 'syreal' Jones</p>
            </div>
            <div className='cve-body-cont'>
                <h2 className='cve-h2'>Question</h2>
                <p className='cve-body-p'>Play through an AI ethics interactive fiction where confident AI outputs can be wrong,
                    subtly wrong, or almost-right. Verify claims, code, and citations to learn practical habits for safe AI-assisted work.
                </p>
                <h2 className='cve-h2'>Solution</h2>
                <p className='cve-body-p'>1. Begin and connect to the instance where the challenge will begin with a background on the scenario 
                </p>
                <div className="cve-img-cont">
                    <img height={400} width={1200} src={`${process.env.PUBLIC_URL}/images/trustbutverify/trust1.png`} alt='trust1'/>
                </div>
                <p className='cve-body-p'>2. Proceed with the challenge, which is set up as a choose-your-own adventure style walkthrough
                </p>
                <div className="cve-img-cont">
                    <img height={400} width={1200} src={`${process.env.PUBLIC_URL}/images/trustbutverify/trust2.png`} alt='trust2'/>
                </div>
                <div className="cve-img-cont">
                    <img height={400} width={1200} src={`${process.env.PUBLIC_URL}/images/trustbutverify/trust3.png`} alt='trust3'/>
                </div>
                <div className="cve-img-cont">
                    <img height={400} width={1200} src={`${process.env.PUBLIC_URL}/images/trustbutverify/trust4.png`} alt='trust4'/>
                </div>
                <p className='cve-body-p'>3. At the end of all the scenarios, the flag is available
                </p>
                <div className="cve-img-cont">
                    <img height={100} width={1200} src={`${process.env.PUBLIC_URL}/images/trustbutverify/trust5.png`} alt='trust5'/>
                </div>
            </div>
        </React.Fragment>
    )
}

export default TRUSTBUTVERIFY;