import React from 'react'
import { Link } from 'react-router-dom';

function STEGO(){
    return(
        <React.Fragment>
             <div className='cve-header-cont'> 
                <h1 className='cve-h1'>Stego RSA</h1>
                <p className='cve-h1-p'>Easy</p>
                <p className='cve-h1-p'>by Yahaya Meddy</p>
            </div>
            <div className='cve-body-cont'>
                <h2 className='cve-h2'>Question</h2>
                <p className='cve-body-p'>A message has been encrypted using RSA. The public key is gone...but someone might 
                    have been careless with the private key. Can you recover it and decrypt the message?
                </p>
                <h2 className='cve-h2'>Solution</h2>
                <p className='cve-body-p'>1. Download the two files needed for the challenge: flag.enc and image.jpg. For note, a .enc file is an
                    encoded/encrypted file which can't be read unless the right key is obtained. So, we need a key in order to be able to obtain the 
                    contents of flag.enc
                </p>
                <p className='cve-body-p'>2. From initial glance, we aren't able to determine anything from the picture in image.jpg. So, we can turn to an online
                    tool called Aperi solve, which will perform analysis on the image file and allow us to see hidden metadata information
                </p>
                <div className="cve-img-cont">
                    <img height={600} width={1200} src={`${process.env.PUBLIC_URL}/images/stegorsa/rsa1.png`} alt='rsa1'/>
                </div>
                <p className='cve-body-p'>3. When Aperi analyzes a file, it runs steganography tests, but it also reveals an interesting comment within the image

                </p>
                <div className="cve-img-cont">
                    <img height={600} width={1200} src={`${process.env.PUBLIC_URL}/images/stegorsa/rsa2.png`} alt='rsa2'/>
                    <img height={600} width={1200} src={`${process.env.PUBLIC_URL}/images/stegorsa/rsa3.png`} alt='rsa3'/>
                </div>
                <p className='cve-body-p'>4. Copy the comment, navigate to CyberChef, and use the Magic Tool to decode the hidden message in the comment
                </p>
                <div className="cve-img-cont">
                    <img height={600} width={1200} src={`${process.env.PUBLIC_URL}/images/stegorsa/rsa4.png`} alt='rsa4'/>
                </div>
                <p className='cve-body-p'>5. After decryption, CyberChef reveals that the comment was the private key needed to read the contents of the 
                    flag.enc file
                </p>
                <div className="cve-img-cont">
                    <img height={600} width={1200} src={`${process.env.PUBLIC_URL}/images/stegorsa/rsa5.png`} alt='rsa5'/>
                </div>
                <p className='cve-body-p'>6. In order to decrypt flag.enc, we use a command line tool called OpenSSL, which provides various cryptographic functions. 
                    As part of the set-up to be able to use OpenSSL, create a .pem file that will store the private key that was found. A .pem file is a specific
                    type of format that stores and can send cryptographic hash keys
                </p>
                <div className="cve-img-cont">
                    <img height={300} width={1000} src={`${process.env.PUBLIC_URL}/images/stegorsa/rsa6.png`} alt='rsa6'/>
                </div>
                <p className='cve-body-p'>7. Copy the entirety of the private key into the file and save
                </p>
                <div className="cve-img-cont">
                    <img height={600} width={1200} src={`${process.env.PUBLIC_URL}/images/stegorsa/rsa7.png`} alt='rsa7'/>
                </div>
                <p className='cve-body-p'>8. Run the OpenSSL command with the following flags: 
                </p>
                <p className='cve-body-p-list'>
                    pkeyutl -decrypt -{'>'} perform decryption function on specified files
                </p>
                <p className='cve-body-p-list'>
                    -inkey , -in , -out -{'>'} specify the private key (which is .pem file created earlier), which file to decrypt, where to output the contents
                </p>
                <div className="cve-img-cont">
                    <img height={100} width={1200} src={`${process.env.PUBLIC_URL}/images/stegorsa/rsa8.png`} alt='rsa8'/>
                </div>
                <p className='cve-body-p'>9. Output the decrypted content to reveal the flag for the challenge
                </p>
                <div className="cve-img-cont">
                    <img height={300} width={1200} src={`${process.env.PUBLIC_URL}/images/stegorsa/rsa9.png`} alt='rsa9'/>
                </div>
            </div>
        </React.Fragment>
    )
}

export default STEGO;