import { NavLink, useLocation, useNavigate} from "react-router-dom"
import { useUserSignupMutation } from "../services/auth.service"
import { useEffect, useState } from "react"

interface signupProps {
    code?:string,
}

const SignupComponent = ({code}:signupProps) => {
  const location = useLocation();
  const [userSignup] = useUserSignupMutation()
  const navigate = useNavigate()
  const [isError, setIsError] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [referralCode,setReferralCode] = useState('')
  const [Data, setData] = useState({
    password: '',
    cpassword: '',
  });
  
  useEffect(() => setReferralCode(code ? code : ''),[code])

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setData({ ...Data, [name]: value });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    setIsError(false)
    setError('');
    event.preventDefault()
    if (Data.password !== Data.cpassword) {
      setIsError(true)
      setError('Passwords do not match.');
      return ;
    } 
    setSubmitting(true)
    if(submitting) return 
    const formData = new FormData(event.currentTarget)
    try {
      type GenericObject = { [key: string]: any }
      const formValues: GenericObject = {}
      for (let pair of formData.entries()) {
        formValues[pair[0]] = pair[1]
      }
     const {
        first_name,
        last_name,
        email,
        password,
        contactNumber,
        refferByCode
      } = formValues
      const resp = await userSignup({
        first_name,
        last_name,
        email,
        password,
        contactNumber,
        refferByCode
      }).unwrap()
      const accessToken = resp.Authorization
      const baSlug = resp.data.baSlug ? resp.data.baSlug : "studies"
      localStorage.setItem("accessToken", accessToken)
      if(baSlug != "studies") localStorage.setItem("baSlug", baSlug)
      setIsSuccess(true)
      if(location.pathname == '/sign-up') {
         setTimeout(() => { navigate(`/${baSlug == 'playcan' ? 'studies': baSlug}`) } ,3000)
      }else{
        if(location.pathname == '/studies') {
          window.location.href = `${window.location.origin.toString()}/${baSlug == 'playcan' ? 'studies': baSlug}`
        }else{
          window.location.reload();
        }
      }
    } catch (e:any) {
      console.log("e ",e);
      setSubmitting(false)
      setIsError(true)
      setError(e.data.message ? e.data.message : "Something wrong please try later")
    }
  }

    return (
        <div className="max-width-small align-center">
            <div className="margin-bottom margin-large">
                <div className="text-align-center">
                    <div className="margin-bottom margin-small">
                    <h1 className="heading-style-h2">Sign Up</h1>
                    </div>
                    <p className="text-size-medium">Create an account to explore BetData Pro.</p>
                </div>
            </div>
            <div className="signup2_form-block w-form">
                <form  onSubmit={handleSubmit} id="wf-form-Sign-up-Form-2" name="wf-form-Sign-up-Form-2" data-name="Sign up Form 2" method="POST" className="signup2_form" data-wf-page-id="653414ba7a7f1db2e93e0b06" data-wf-element-id="32379367-555c-edc2-e3de-37309e2d22c2">
                <div className="form-field-wrapper">
                <input type="text" className="form-input w-input" maxLength={256} name="first_name" data-name="Sign Up Form 2 Email 2" placeholder="First Name" id="Sign-up-Form-2-Email-3" required/>
                </div>
                <div className="form-field-wrapper">
                <input type="text" className="form-input w-input" maxLength={256} name="last_name" data-name="Sign Up Form 2 Email 2" placeholder="Last Name" id="Sign-up-Form-2-Email-2" required/>
                </div>
                <div className="form-field-wrapper">
                <input type="email" className="form-input w-input" maxLength={256} name="email" data-name="Sign Up Form 2 Email" placeholder="Email" id="Sign-up-Form-2-Email" required/>
                </div>
                <div className="form-field-wrapper">
                <input type="tel" className="form-input w-input" maxLength={10} name="contactNumber" data-name="Sign Up Form 2 Email 2" placeholder="Phone Number" id="Sign-up-Form-2-Email-5" required/>
                </div>
                <div className="form-field-wrapper">
                <input type="password" className="form-input w-input" maxLength={256} name="password" data-name="Sign Up Form 2 Password" placeholder="Password" id="Sign-Up-Form-2-Password1" minLength={6} onChange={handleInputChange} required/>
                </div>
                <div className="form-field-wrapper">
                <input type="password" className="form-input w-input" minLength={6} maxLength={256} name="cpassword" data-name="Sign Up Form 2 Password" placeholder="Confirm Password" id="Sign-Up-Form-2-Password" onChange={handleInputChange} required/>
                </div>
                {error && <div className="error-text">{error}</div>}
                <div className="form-field-wrapper">
                <input type="text" className="form-input w-input" maxLength={256} name="refferByCode" data-name="Sign Up Form 2 Email 2" placeholder="Brand Ambassador Referral Code" id="Sign-up-Form-2-Email-4" defaultValue={referralCode} required/>
                </div>
                <label className="w-checkbox checkbox-field">
                <div className="w-checkbox-input w-checkbox-input--inputType-custom checkbox-7 w--redirected-checked"></div>
                <input type="checkbox" readOnly id="Terms-and-Conditions" name="terms" data-name="Terms And Conditions" checked required style={{opacity:0,position:'absolute',zIndex:-1}} /><span className="checkbox-label w-form-label" >I agree to the <NavLink to="/terms">Terms and Conditions</NavLink></span>
                </label>
                <input type="submit" value={!submitting ? "Sign Up" : "Please wait"} className="button max-width-full w-button"/>
                </form>
                {isSuccess && 
                    <div className="success-message w-form-done">
                    <div className="success-text">Thank you! Your submission has been successfull . redirecting...!</div>
                </div>
                } 
                { isError && (
                    <div className="error-message w-form-fail">
                    <div className="error-text">{error}</div>
                    </div>
                )}
            </div>
    </div>
       )
}

export default SignupComponent