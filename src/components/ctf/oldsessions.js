import React from 'react'
import { Link } from 'react-router-dom';

function OLD(){
    return(
        <React.Fragment>
             <div className='cve-header-cont'> 
                <h1 className='cve-h1'>Old Sessions</h1>
                <p className='cve-h1-p'>Easy</p>
                <p className='cve-h1-p'>by David Gaviria</p>
            </div>
            <div className='cve-body-cont'>
                <h2 className='cve-h2'>Question</h2>
                <p className='cve-body-p'>Proper session timeout controls are critical for securing user accounts. If a user logs in on a public or shared computer
                    but doesn't explicitly log out (instead simply closing the browser tab), and session expiration dates are misconfigured, the session may remain active 
                    indefinitely. This then allows an attacker using the same browser later to access the user's account without needing credentials, exploiting
                    the fact that sessions never expire and remain authenticated.
                </p>
                <h2 className='cve-h2'>Solution</h2>
                <p className='cve-body-p'>1. Launch challenge instance and navigate to the page where you'll see this login page
                </p>
                <div className="cve-img-cont">
                    <img height={600} width={1200} src={`${process.env.PUBLIC_URL}/images/oldsessions/old1.png`} alt='old1'/>
                </div>
                <p className='cve-body-p'>2. Click Register to create an account and get ability to login
                </p>
                <div className="cve-img-cont">
                    <img height={600} width={1200} src={`${process.env.PUBLIC_URL}/images/oldsessions/old2.png`} alt='old2'/>
                </div>
                <p className='cve-body-p'>3. Set random username and password
                </p>
                <div className="cve-img-cont">
                    <img height={600} width={1200} src={`${process.env.PUBLIC_URL}/images/oldsessions/old3.png`} alt='old3'/>
                </div>
                <p className='cve-body-p'>4. Go back to login page and login with the credentials just registered
                </p>
                <div className="cve-img-cont">
                    <img height={600} width={1200} src={`${process.env.PUBLIC_URL}/images/oldsessions/old4.png`} alt='old4'/>
                </div>
                <p className='cve-body-p'>5. Once logged in, the Homepage is visible and we see someone commented that there is a 
                    subpage at <i>/sessions</i>
                </p>
                <div className="cve-img-cont">
                    <img height={800} width={1200} src={`${process.env.PUBLIC_URL}/images/oldsessions/old5.png`} alt='old5'/>
                </div>
                <p className='cve-body-p'>6. Navigate to the new page by appending <i>/sessions</i> to the end of the url. Here we are able to see
                cookies for sessions that have been logged in. Important for us, we are able to see the cookie session for an account called "admin"
                </p>
                <div className="cve-img-cont">
                    <img height={400} width={1200} src={`${process.env.PUBLIC_URL}/images/oldsessions/old6.png`} alt='old6'/>
                </div>
                <p className='cve-body-p'>7. Copy the admin session cookies and right click to Inspect the page
                </p>
                <div className="cve-img-cont">
                    <img height={600} width={1200} src={`${process.env.PUBLIC_URL}/images/oldsessions/old7.png`} alt='old7'/>
                </div>
                <p className='cve-body-p'>8. Within the Inspect page, navigate to Storage, then the Cookies subtab, where we are able to see the current cookie value of our session
                </p>
                <div className="cve-img-cont">
                    <img height={700} width={1200} src={`${process.env.PUBLIC_URL}/images/oldsessions/old8.png`} alt='old8'/>
                </div>
                <p className='cve-body-p'>9. Replace the current cookie value with the admin session cookie that was copied earlier
                </p>
                <div className="cve-img-cont">
                    <img height={600} width={1200} src={`${process.env.PUBLIC_URL}/images/oldsessions/old9.png`} alt='old9'/>
                </div>
                <p className='cve-body-p'>10. Navigate back to the original page and we see the flag for the challenge is showing up
                </p>
                <div className="cve-img-cont">
                    <img height={800} width={1200} src={`${process.env.PUBLIC_URL}/images/oldsessions/old10.png`} alt='old10'/>
                </div>
            </div>
        </React.Fragment>
    )
}

export default OLD;