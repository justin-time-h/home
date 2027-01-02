import React from 'react'

function G74M(){
    return(
        <React.Fragment>
            <div className='cve-header-cont'> 
                <h1 className='cve-h1'>GHSA-pj37-xcvq-g74m: Missing authorization on update endpoints used by cronjobs</h1>
                <p className='cve-h1-p' href='https://github.com/wavelog/wavelog/security/advisories/GHSA-pj37-xcvq-g74m'>https://github.com/wavelog/wavelog/security/advisories/GHSA-pj37-xcvq-g74m</p>
                <p className='cve-h1-p'>Severity: Moderate (6.5/10)</p>
                <p className='cve-h1-p'>CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:L/A:L</p>
            </div>
            <div className='cve-body-cont'>
                <h2 className='cve-h2'>What is Wavelog?</h2>
                <p className='cve-body-p'>Wavelog is a self-hosted PHP application that allows you to log your amateur radio contacts
                    anywhere, through a web browser and active internet connection. You can access their website at: https://www.wavelog.org/,
                    and their github at: https://github.com/wavelog/
                </p>
                <h2 className='cve-h2'>Executive Summary</h2>
                <p className='cve-body-p'>It was identified that the program is vulnerable to unauthorized user actions, 
                    making it possible to trigger outbound requests from the Wavelog server and unauthenticated internal data-sync function calls. 
                    It ultimately undermines the consistent authorize() checks present elsewhere in the code that aim to ensure login-only access, 
                    possibly leading to denial of service by a third party repeatedly triggering large table reloads, 
                    consuming CPU/DB/network resources.
                </p>
                <h2 className='cve-h2'>Steps</h2>
                <p className='cve-body-p'>1. Open up an incognito window without login/session cookies</p>
                <p className='cve-body-p'>2. Modify web address and search with /update/dxcc (EX: index.php/update/dxcc)</p>
                <p className='cve-body-p-list'>
                    a. Alternative: docker exec wavelog-test-db mariadb -uwavelog -pChangeMePlease123! wavelog -e 
                    "SELECT COUNT(*) FROM dxcc_entities;" 
                </p>
                <p className='cve-body-p-list'>
                    b. Alternative: curl.exe -v http://localhost:8086/index.php/update/dxcc 2{'>'}&1
                </p>
                <h2 className='cve-h2'>Proof of Concept</h2>
                <p>Searched the url in a new incognito Firefox window: </p>
                <div className="cve-img-cont">
                    <img src={`${process.env.PUBLIC_URL}/images/wavelogpoc/wvl1.png`} alt='wvl1'/>
                </div>
                <p>Ran command <i>docker exec wavelog-test-db mariadb -uwavelog -pChangeMePlease123! wavelog -e 
                    "SELECT COUNT(*) FROM dxcc_entities;</i> before logging in Wavelog; Receive response (403 rows)</p>
                <div className="cve-img-cont">
                    <img height={50} width={1200} src={`${process.env.PUBLIC_URL}/images/wavelogpoc/wvl2.png`} alt='wvl2'/>
                </div>
                <p>Check Wavelog's internal cron/scheduling table in local setup to see if there's a last_run 
                    timestamp specifically tracking when the dxcc update job last executed; Receive response (2026-07-20 01:09:02)</p>
                <div className="cve-img-cont">
                    <img height={70} width={1200} src={`${process.env.PUBLIC_URL}/images/wavelogpoc/wvl3.png`} alt='wvl3'/>
                </div>
                <p>Running curl against the website without login credentials; Receive response (HTTP OK) </p>
                <div className="cve-img-cont">
                    <img height={400} width={1200} src={`${process.env.PUBLIC_URL}/images/wavelogpoc/wvl4.png`} alt='wvl4'/>
                </div>
                <p>Now looking at Update.php, we see that it requires authorization(99). This is standard and works.</p>
                <div className="cve-img-cont">
                    <img height={170} width={1200} src={`${process.env.PUBLIC_URL}/images/wavelogpoc/wvl5.png`} alt='wvl5'/>
                </div>
                <p>However if seen in the dxcc function, it’s missing or isn’t calling that authorization code. 
                    Hence, giving access to that function. </p>
                <div className="cve-img-cont">
                    <img height={300} width={800} src={`${process.env.PUBLIC_URL}/images/wavelogpoc/wvl6.png`} alt='wvl6'/>
                </div>
                <p>This isn’t just limited to this one function, we can also do it to:
                    http://localhost:8086/index.php/update/update_dok</p>
                <div className="cve-img-cont">
                    <img height={300} width={900} src={`${process.env.PUBLIC_URL}/images/wavelogpoc/wvl7.png`} alt='wvl7'/>
                </div>
                <div className="cve-img-cont">
                    <img src={`${process.env.PUBLIC_URL}/images/wavelogpoc/wvl8.png`} alt='wvl8'/>
                </div>
                 <h2 className='cve-h2'>Remediation</h2>
                <p className='cve-body-p'>Similarly to how different functions throughout the code has an 
                    authentication check prior to performing any commands, adding a line like: <br /> <br />
                    <i>if(!$this-{'>'}user_model-{'>'}authorize(99)) {'{'} $this-{'>'}session-{'>'}set_flashdata('error', __  
                    ("You're not allowed to do that!")); redirect('dashboard'); {'}'} </i> <br /> <br />
                    This can prevent the discovered vulnerability. If some of these need to remain 
                    reachable by the internal cron runner (`Cron.php::run()` calls them via `local_url()`), 
                    gate them on a shared secret between `Cron.php` and `Update.php` instead of leaving them 
                    fully open. Additionally, designing a way for each method to need to call one centralized 
                    authorization header could also work.
                </p>
                <h2 className='cve-h2'>Impact</h2>
                <p className='cve-body-p'>By simply appending /update/dxcc or any other endpoint at the end of the URL, an attacker can force a server operation 
                    that wipes and reloads the local tables. This can possibly lead to: <br />
                    {'• '}Empty or partially-filled DXCC data tables if the repopulation triggered by the attacker fails partway <br />
                    {'• '}Consumption of server's bandwidth/CPU through their control <br />
                    {'• '}Run a script to force the Wavelog servers to constantly make requests to third-party APIs 
                    for data, possibly getting the server's IP flagged or worse blocked by those services <br />
                    One note for accuracy: these fetch from hardcoded upstream URLs (Clublog, SOTA, etc.), so the outbound request isn't attacker-controlled
                </p>
                <h2 className='cve-h2'>Additional Notes</h2>
                <p className='cve-body-p'>This CVE was found along with my friend SimonCats! :D You should check out his github at: https://simon-6.gitbook.io/simoncyber
                </p>
            </div>
        </React.Fragment>
    )
}

export default G74M;