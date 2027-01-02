import React from 'react'

function Home(){
    return(
        <React.Fragment>
            <div className="flex-container">
                <img className="home-img" height={400} width={300} src={`${process.env.PUBLIC_URL}/images/catstare.jpg`} alt="cat staring" />
                <div className="text-container">
                    <h1>hi :)</h1>
                    <p>I'm Justin, a student at USC, studying cybersecurity!</p>
                    <p>I made this website for record-keeping purposes for any of my past work and
                        if anyone might find it interesting and/or helpful!
                    </p>
                </div>
            </div>
            <div className="text-cont">
                <p>Any writeups for challenges or CTFs are under ctf </p>
                <p>My bug bounty/vulnerability research can be found under cve</p>
                <p>Other miscellaneous notes and topics are located in other</p>
                <p>Finally, any of my contacts can be found below!</p>
                <p>Thank you for visiting!</p>
                <p>≽^-⩊-^≼</p>
            </div>
            <div className="img-container">
                <img className="home-img" height={300} width={300} src={`${process.env.PUBLIC_URL}/images/yippee.png`} alt="yippee" />
            </div>
        </React.Fragment>
    )
}

export default Home;