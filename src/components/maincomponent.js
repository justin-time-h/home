// Sources - Getting Started with React, Kit Fuderich
// Errors for using Redirect/withRouter https://bobbyhadz.com/blog/react-export-withrouter-was-not-found-in-react-router-dom

import React from 'react'
import '../App.css'
import Header from './headercomponent'
import Footer from './footercomponenet'

import Home from './home'
import CTF from './ctf'
import WEBEXPLOIT from './ctf/webexploitations'
import CRYPTO from './ctf/cryptography'
import OLD from './ctf/oldsessions'
import STEGO from './ctf/stegorsa'
import REVENG from './ctf/reverseengineering'
import FORENSICS from './ctf/forensics'
import BINDIGITS from './ctf/binarydigits'
import GENSKILLS from './ctf/generalskills'
import UNDO from './ctf/undo'
import BINEXPLOIT from './ctf/binaryexploitation'
import QUIZPLOIT from './ctf/quizploit'
import BLOCKCHAIN from './ctf/blockchain'
import AI from './ctf/artificialintelligence'
import TRUSTBUTVERIFY from './ctf/trustbutverify'
import CVE from './cve'
import OTHER from './other'
import SAMPLEISP from './other/sampleisp'
import G74M from './cve/GHSA-pj37-xcvq-g74m'



import {Routes, Route} from 'react-router-dom'

function Main (){
    return(
        <React.Fragment>
            <Header/> 
            <Routes>
                <Route path='/' element={<Home />}/>
                <Route path='/home' element={<Home />}/>
                <Route path='/ctf' element={<CTF />}/>
                <Route path='/webexploitations' element={<WEBEXPLOIT />}/>
                <Route path='/webexploitations/oldsessions' element={<OLD />}/>
                <Route path='/cryptography' element={<CRYPTO />}/>
                <Route path='/cryptography/stegorsa' element={<STEGO />}/>
                <Route path='/reverseengineering' element={<REVENG />}/>
                <Route path='/forensics' element={<FORENSICS />}/>
                <Route path='/forensics/binarydigits' element={<BINDIGITS />}/>
                <Route path='/generalskills' element={<GENSKILLS />}/>
                <Route path='/generalskills/undo' element={<UNDO />}/>
                <Route path='/binaryexploitation' element={<BINEXPLOIT />}/>
                <Route path='/binaryexploitation/quizploit' element={<QUIZPLOIT />}/>
                <Route path='/blockchain' element={<BLOCKCHAIN />}/>
                <Route path='/artificialintelligence' element={<AI />}/>
                <Route path='/artificialintelligence/trustbutverify' element={<TRUSTBUTVERIFY />}/>
                <Route path='/cve' element={<CVE />}/>
                <Route path='/other' element={<OTHER />}/>
                <Route path='/other/sampleisp' element={<SAMPLEISP />}/>
                <Route path='/GHSA-pj37-xcvq-g74m' element={<G74M />}/>
            </Routes>
            <Footer/>
        </React.Fragment>
    )
}

export default Main;
