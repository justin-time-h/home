import React from 'react'
import { Link } from 'react-router-dom';

function QUIZPLOIT(){
    return(
        <React.Fragment>
             <div className='cve-header-cont'> 
                <h1 className='cve-h1'>Quizploit</h1>
                <p className='cve-h1-p'>Easy</p>
                <p className='cve-h1-p'>by Aditya Sudhansu</p>
            </div>
            <div className='cve-body-cont'>
                <h2 className='cve-h2'>Question</h2>
                <p className='cve-body-p'>Solve the quiz. 
                </p>
                <h2 className='cve-h2'>Solution</h2>
                <p className='cve-body-p'>1.  Download the two files needed for the challenge: vuln and vuln.c, and then launch the instance. For note, a .c is a file 
                    that contains source code that is written in C
                </p>
                <p className='cve-body-p'>2. Connect to the challenge where it will begin with a lot of helpful definitions for terms used throughout the challenge
                </p>
                <div className="cve-img-cont">
                    <img height={1000} width={1200} src={`${process.env.PUBLIC_URL}/images/quizploit/quizploit1.png`} alt='quizploit1'/>
                </div>
                <p className='cve-body-p'>3. Before starting to answer the questions, run <i>file vuln</i> and <i>cat vuln.c</i> in a new terminal to see details regarding
                the files downloaded for the challenge
                </p>
                <p className='cve-body-p-list'>
                    file -{'>'} determines type of the provided file by looking at content and metadata rather than the extension
                </p>
                <p className='cve-body-p-list'>
                    cat -{'>'} reads files and prints out its content
                </p>
                <div className="cve-img-cont">
                    <img height={100} width={1400} src={`${process.env.PUBLIC_URL}/images/quizploit/quizploit2.png`} alt='quizploit2'/>
                    <img height={1000} width={1200} src={`${process.env.PUBLIC_URL}/images/quizploit/quizploit3.png`} alt='quizploit3'/>
                </div>
                <p className='cve-body-p'>4. Question 1 asks whether the <i>vuln</i> file is 32 or 64-bit and the <i>file</i> command tells us it's 64-bit ELF file. For note, an 
                ELF file stands for {'"'}executable and linkable format{'"'} and is standard for executables, object code, etc
                </p>
                <div className="cve-img-cont">
                    <img height={400} width={1200} src={`${process.env.PUBLIC_URL}/images/quizploit/quizploit4.png`} alt='quizploit4'/>
                </div>
                <p className='cve-body-p'>5. Question 2 asks what the linking of the binary is for the <i>vuln</i> file and the <i>file</i> command tells us it's dynamically linked. For note,
                linking of binary is the process of combining code with external libraries into a single executable. Static linking is where you compile all the necessary code from the library
                into your file. Dynamic linking is where pointers to the library file are put in the final executable where it is necessary, rather than having
                its code
                </p>
                <div className="cve-img-cont">
                    <img height={400} width={1200} src={`${process.env.PUBLIC_URL}/images/quizploit/quizploit5.png`} alt='quizploit5'/>
                </div>
                <p className='cve-body-p'>6. Question 3 asks whether the file is stripped or not and the <i>file</i> command tells us it's not stripped. For note, 
                stripped means removing any unnecessary, additional information from the file. Non-stripped means that the extra information, such as debugging
                information, is still in the file. Whether or not a file is stripped does not affect how the program runs
                </p>
                <div className="cve-img-cont">
                    <img height={400} width={1200} src={`${process.env.PUBLIC_URL}/images/quizploit/quizploit6.png`} alt='quizploit6'/>
                </div>
                <p className='cve-body-p'>7. Question 4 asks what the buffer size of the vuln() function in our <i>vuln.c</i> file is and <i>cat</i> tells us it's 0x15. For 
                note, this type of number format is hexadecimal, which is in base 16 compared to decimal which is in base 10
                </p>
                <div className="cve-img-cont">
                    <img height={400} width={1200} src={`${process.env.PUBLIC_URL}/images/quizploit/quizploit7.png`} alt='quizploit7'/>
                </div>
                <p className='cve-body-p'>8. Question 5 asks how many bytes are read into the buffer and <i>cat</i>, specifically in the fgets function, tells us its 0x90 
                </p>
                <div className="cve-img-cont">
                    <img height={500} width={1200} src={`${process.env.PUBLIC_URL}/images/quizploit/quizploit8.png`} alt='quizploit8'/>
                </div>
                <p className='cve-body-p'>9. Question 6 asks whether there is a buffer overflow vulnerability within our program and comparing our two previous answers 
                    shows us there is. 0x90 bytes is can be input with fgets, but the program's current buffer size is 0x15
                </p>
                <div className="cve-img-cont">
                    <img height={500} width={1200} src={`${process.env.PUBLIC_URL}/images/quizploit/quizploit9.png`} alt='quizploit9'/>
                </div>
                <p className='cve-body-p'>10. Question 7 asks for a C function that can cause a buffer overflow in the code and, using the information from before, we know 
                    fgets is reading more bytes the buffer size
                </p>
                <div className="cve-img-cont">
                    <img height={400} width={1200} src={`${process.env.PUBLIC_URL}/images/quizploit/quizploit10.png`} alt='quizploit10'/>
                </div>
                <p className='cve-body-p'>11. Question 8 asks for the name of a function that is supposedly not called within the program and looking through the file,
                    we see that function is <i>win</i>
                </p>
                <div className="cve-img-cont">
                    <img height={400} width={1200} src={`${process.env.PUBLIC_URL}/images/quizploit/quizploit11.png`} alt='quizploit11'/>
                </div>
                <p className='cve-body-p'>12. Question 9 asks for the name of an exploit that can take advantage of the vulnerability and the previous challenges
                    have indicated that the correct answer is buffer overflow
                </p>
                <div className="cve-img-cont">
                    <img height={400} width={1200} src={`${process.env.PUBLIC_URL}/images/quizploit/quizploit12.png`} alt='quizploit12'/>
                </div>
                <p className='cve-body-p'>13. Question 10 asks how many bytes of overflow are possible. So, convert the two hexadecimal values to decimal format with (# * 16^n-1), 
                    where n starts at 1, and we calculate starting with the right most number
                </p>
                <p className='cve-body-p-list'>
                    0x15 becomes (5 * 16^(1-1)) = 5, (1 * 16(2-1)) = 16, sum the values 5+16, and it converts to 21 
                    <br />
                    0x90 becomes (0 * 16^(1-1)) = 0, (9 * 16^(2-1)) = 144, sum the values 0+144, and it converts to 144
                </p>
                <p className='cve-body-p'>Now, the question is asking for how many bytes of overflow are possible, so find the difference 144 - 21 and the answer is 123. If we
                    want to convert back to hexadecimal, divide by 16 and convert to hex until the remainder is 0
                </p>
                <p className='cve-body-p-list'>
                    123 becomes (123 / 16) = 7 remainder 11, convert 11 to hex and it becomes B
                    <br />
                    7 becomes (7 / 16) = 0 remainder 7, convert 7 to hex and it stays 7
                </p>
                <p className='cve-body-p'>
                    So, the hexadecimal format answer is 0x7B
                </p>
                <div className="cve-img-cont">
                    <img height={500} width={1200} src={`${process.env.PUBLIC_URL}/images/quizploit/quizploit13.png`} alt='quizploit13'/>
                    <img height={500} width={1200} src={`${process.env.PUBLIC_URL}/images/quizploit/quizploit18.png`} alt='quizploit18'/>
                </div>
                <p className='cve-body-p'>14. Question 11 asks what protection is enabled on our vuln file, so run a new command <i>checksec</i> and it tells NX
                is in use
                </p>
                <p className='cve-body-p-list'>
                    checksec --file= -{'>'} format to checksec, identifies security properties of binary files
                </p>
                <p className='cve-body-p-list'>
                    NX -{'>'} no-execute, prevents user input from being executed by the program
                    <br />
                    <br />
                    Other
                    <br />
                    RELRO -{'>'} relocation read-only, protects the global offset table from being overwritten in buffer overflows
                    <br />
                    STACK CANARY -{'>'} predetermined value that gets validated before a function returns to check for buffer overflows 
                    <br />
                    PIE -{'>'} position independent executable, allows address space layout randomization so programs can be loaded in random memory addresses
                    <br />
                    RPATH / RUNPATH -{'>'} specify directories to look for in shared libraries, runpath is more modern
                    <br />
                    Symbols -{'>'} identifies any debugging symbols
                    <br />
                    FORTIFY -{'>'} indicates whether FORTIFY_SOURCE is enabled, which detects and prevents known buffer overflows
                </p>
                <div className="cve-img-cont">
                    <img height={400} width={1400} src={`${process.env.PUBLIC_URL}/images/quizploit/quizploit19.png`} alt='quizploit19'/>
                    <img height={600} width={1200} src={`${process.env.PUBLIC_URL}/images/quizploit/quizploit14.png`} alt='quizploit14'/>
                </div>
                <p className='cve-body-p'>15. Question 12 asks which exploit can bypass NX and this can be done through return-oriented programming aka ROP.
                    ROP is a technique that utilizes real code within the program memory to exploit, which would bypass NX and the need to execute one's
                    own malicious code
                </p>
                <div className="cve-img-cont">
                    <img height={400} width={1200} src={`${process.env.PUBLIC_URL}/images/quizploit/quizploit15.png' alt='quizploit15`}/>
                </div>
                <p className='cve-body-p'>16. Question 13 asks for the hexadecimal address of win() in the vuln.c program. Running <i>nm vuln</i> and locating win returns
                0000000000401176, which can be rewritten as 0x401176
                </p>
                <p className='cve-body-p-list'>
                    nm -{'>'} name list, lists out functions and variables within a compiled binary file
                </p>
                <div className="cve-img-cont">
                    <img height={500} width={1200} src={`${process.env.PUBLIC_URL}/images/quizploit/quizploit16.png`} alt='quizploit16'/>
                </div>
                <p className='cve-body-p'>17. Now, we receive the challenge flag
                </p>
                <div className="cve-img-cont">
                    <img height={400} width={1200} src={`${process.env.PUBLIC_URL}/images/quizploit/quizploit17.png`} alt='quizploit17'/>
                </div>
            </div>
        </React.Fragment>
    )
}

export default QUIZPLOIT;