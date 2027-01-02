import React from 'react'
import { Link } from 'react-router-dom';

function UNDO(){
    return(
        <React.Fragment>
             <div className='cve-header-cont'> 
                <h1 className='cve-h1'>Undo</h1>
                <p className='cve-h1-p'>Easy</p>
                <p className='cve-h1-p'>by Yahaya Meddy</p>
            </div>
            <div className='cve-body-cont'>
                <h2 className='cve-h2'>Question</h2>
                <p className='cve-body-p'>Can you reverse a series of Linux text transformations to recover the original flag?
                </p>
                <h2 className='cve-h2'>Solution</h2>
                <p className='cve-body-p'>1. Begin and connect to the instance where the challenge will begin with a message 
                </p>
                <div className="cve-img-cont">
                    <img height={200} width={1200} src={`${process.env.PUBLIC_URL}/images/undo/undo1.png`} alt='undo1'/>
                </div>
                <p className='cve-body-p'>2. First step asks to decode a base64 encoded string, so to reverse use: <i>base64 -d</i>
                </p>
                <p className='cve-body-p-list'>
                    base64 -{'>'} command for encoding/decoding in base64
                </p>
                <p className='cve-body-p-list'>
                    -d -{'>'} base64 flag to indicate decode
                </p>
                <div className="cve-img-cont">
                    <img height={200} width={1200} src={`${process.env.PUBLIC_URL}/images/undo/undo2.png`} alt='undo2'/>
                </div>
                <p className='cve-body-p'>3. Second step asks to reverse the reversed string, so: <i>rev</i>
                </p>
                <p className='cve-body-p-list'>
                    rev -{'>'} reverses the order of characters
                </p>
                <div className="cve-img-cont">
                    <img height={200} width={1200} src={`${process.env.PUBLIC_URL}/images/undo/undo3.png`} alt='undo3'/>
                </div>
                <p className='cve-body-p'>4. Third step asks to replace the dashes with underscores, so use: <i>tr '-' '_'</i>
                </p>
                <p className='cve-body-p-list'>
                    tr -{'>'} translate allows changes to be made to characters 
                </p>
                <p className='cve-body-p-list'>
                    '-' '_' -{'>'} indicates to swap any dashes within the string with underscores
                </p>
                <div className="cve-img-cont">
                    <img height={200} width={1200} src={`${process.env.PUBLIC_URL}/images/undo/undo4.png`} alt='undo4'/>
                </div>
                <p className='cve-body-p'>5. Fourth step asks to replace parentheses with curly braces, so use the same concept as the previous step:
                    <i> tr '()' '{'{}'}'</i>
                </p>
                <div className="cve-img-cont">
                    <img height={200} width={1200} src={`${process.env.PUBLIC_URL}/images/undo/undo5.png`} alt='undo5'/>
                </div>
                <p className='cve-body-p'>6. Fifth step asks to reverse ROT13 encoding, so to undo: <i>tr 'A-Za-z' 'N-ZA-Mn-za-m'</i> <br />
                ROT13 is a type of cipher that replaces a letter from the alphabet with the letter 13 spaces after it, so for example <i>A</i> would
                become <i>N</i>
                </p>
                <p className='cve-body-p-list'>
                    'A-Za-z' -{'>'} the dashes {'(-)'} indicates to expand out to all the alphabetical characters; two ranges are included to
                    cover both upper and lowercase
                </p>
                <p className='cve-body-p-list'>
                    'N-ZA-Mn-za-m' -{'>'} same concept as the previous, but this range begins with <i>N</i> in order to reverse the ROT13 cipher; Additionally,
                    the range stops at Z as an error would occur due to ASCII character values where Z is 90 and A goes back to 65
                </p>
                <div className="cve-img-cont">
                    <img height={200} width={1200} src={`${process.env.PUBLIC_URL}/images/undo/undo6.png`} alt='undo6'/>
                </div>
                <p className='cve-body-p'>6. From there, we receive the challenge flag
                </p>
                <div className='cve-img-cont'>
                    <img height={150} width={1200} src={`${process.env.PUBLIC_URL}/images/undo/undo7.png`} alt='undo7'/>
                </div>
            </div>
        </React.Fragment>
    )
}

export default UNDO;