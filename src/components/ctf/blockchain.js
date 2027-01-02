import React from 'react'
import { Link } from 'react-router-dom';

function BLOCKCHAIN(){
    return(
        <React.Fragment>
            <div className='pages-flex-container'>
                <h1>Coming Soon!</h1>
            </div>
            <div className="img-container">
                <img className="home-img" height={300} width={300} src={`${process.env.PUBLIC_URL}/images/catconstruction.jpg`} alt="construction" />
            </div>
        </React.Fragment>
    )
}

export default BLOCKCHAIN;