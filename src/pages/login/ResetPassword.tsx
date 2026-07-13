import { Layout } from "../../components/layout"
import Logo from "../../assets/images/BetDataPro-Logo.png"
import { NavLink, useNavigate, useParams } from "react-router-dom"
import { useUserResetPasswordMutation } from "../../services/auth.service"
import { useState } from "react"

const ResetPassword = () => {
  const { token} = useParams<{ token: string }>()
  const navigate = useNavigate()
  if(!token) navigate("/login")
  const [userResetPassword] = useUserResetPasswordMutation()
  const [isSuccess, setIsSuccess] = useState(false)
  const [isError, setIsError] = useState(false)
  const [error, setError] = useState('')
  const [Data, setData] = useState({
    password: '',
    cpassword: '',
  });

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setData({ ...Data, [name]: value });
  };
  
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    setIsError(false)
    setError('');
    event.preventDefault()
    console.log("Data ",Data);
    if (Data.password !== Data.cpassword) {
      setIsError(true)
      setError('Passwords do not match.');
      return ;
    } 
    const data = new FormData(event.currentTarget)
    const password = data.get("password") as string
    try {
       await userResetPassword({
        token,
        password,
      }).unwrap()
      setIsSuccess(true)
      setTimeout(() => navigate("/login"), 3000)
    } catch (e:any) {
      setIsError(true)
      setError(e.data.message ? e.data.message : "Invalid link please try correct one")
    }
  }
  return (
    <Layout>
         <section className="section_signup2">
        <div className="padding-global">
          <div className="signup2_component">
            <div className="signup2_navbar">
            <NavLink to="/" className="signup2_logo-link w-nav-brand">
                <img src={Logo} loading="lazy" alt="" width="100px"/>
            </NavLink>
              <div><span className="hide-mobile-landscape">Don&#x27;t have an account?</span>
              <NavLink to="/sign-up" className="text-style-link"> Sign Up</NavLink>
              </div>
            </div>
            <div className="max-width-small align-center">
              <div className="margin-bottom margin-large">
                <div className="text-align-center">
                  <div className="margin-bottom margin-small">
                    <h1 className="heading-style-h2">Password Reset</h1>
                  </div>
                  <p className="text-size-medium">Create a new password</p>
                </div>
              </div>
              <div className="signup2_form-block w-form">
                <form onSubmit={handleSubmit} id="wf-form-Sign-up-Form-2" name="wf-form-Sign-up-Form-2" data-name="Sign up Form 2"   method="POST" className="signup2_form" data-wf-page-id="652eafd655c2b0e85596746e" data-wf-element-id="32379367-555c-edc2-e3de-37309e2d22c2">
                <div className="form-field-wrapper">
                  <input type="password" className="form-input w-input" maxLength={256} name="password" data-name="Password" placeholder="Password" id="Password-2" required  onChange={handleInputChange} />
                  </div>
                    <div className="form-field-wrapper">
                      <input type="password" className="form-input w-input" maxLength={256} name="cpassword" data-name="Confirm Password" placeholder="Confirm Password" id="Confirm-Password" required onChange={handleInputChange} /></div>
                  <div id="w-node-f81b0d27-a1fb-2137-3a09-3ddb9304b708-5596746e" className="button-group is-center">
                    <input type="submit" value="Save" data-wait="Please wait..." className="button max-width-full w-button"/></div>
                </form>
                { isSuccess && (
                    <div className="success-message w-form-done">
                    <div className="success-text">We have reset your password. Login with new password</div>
                    </div>
                 )}
                { isError && (
                <div className="error-message w-form-fail">
                  <div className="error-text">{error}</div>
                </div>
                )}
              </div>
            </div>
           
          </div>
        </div>
      </section>
    </Layout>
  )
}
export default ResetPassword