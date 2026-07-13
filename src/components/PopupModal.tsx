import { useState } from "react"
import SignupComponent from "./SingupComponent"
import LoginComponent from "./LoginComponent"

interface modalProps {
    code?:string,
    from?:string
}

const  PopupModal = ({code}:modalProps) => {
    const [isSignup,setIsSingup] = useState(true)
    return (
        <div data-w-id="36e15eb8-3bd6-d31e-8fb5-10496de9aaa1" style={{display:'block',opacity:1}}  className="pop-up">
            <div className="modal">
                {isSignup ? <SignupComponent code={code} /> : <LoginComponent /> }
                
                <div style={{marginTop:'10px'}}>
                    {isSignup ?
                    ( <span>Already have an account?
                        <span className="text-style-link" onClick={() => setIsSingup(false)}> Log In</span></span>)
                        :
                    (
                         <span>Don&#x27;t have an account?
                         <span className="text-style-link" onClick={() => setIsSingup(true)}> Sign Up</span></span>
                    ) 
                    
                    }
                   
                   
                </div>   
            </div>
      </div>
    )
}

export default PopupModal