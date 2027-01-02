import React from 'react'
import { Link } from 'react-router-dom';

function SAMPLEISP(){
    return(
        <React.Fragment>
             <div className='cve-header-cont'> 
                <h1 className='cve-h1'>SAMPLE ISP</h1>
            </div>
            <div className='cve-body-cont'>
                <p className='cve-body-p'>This is my Information Security Plan that I had written up throughout a semester in a class where 
                    I learned how to translate technical issues into business/legal/operational consequences and overall governance, risk, and compliance
                    in relation to cybersecurity! :D 
                 </p>
            </div>
            <div style={{ width: '100%', height: '100vh' }}>
            <iframe
            src={`${process.env.PUBLIC_URL}/isp.pdf`}
            title="SAMPLEISP"
            width="100%"
            height="100%"
            style={{ border: 'none' }}
            />
            </div>
        </React.Fragment>
    )
}

export default SAMPLEISP;