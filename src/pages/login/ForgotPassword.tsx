import { Layout } from "../../components/layout"
import Logo from "../../assets/images/BetDataPro-Logo.png"
import { NavLink, useNavigate } from "react-router-dom"
import { useUserForgotPasswordMutation} from "../../services/auth.service"
import { useState } from "react"

const ForgotPassword = () => {
  const [forgotPassword] = useUserForgotPasswordMutation()
  const [isSuccess, setIsSuccess] = useState(false)
  const [isError, setIsError] = useState(false)
  const navigate = useNavigate()
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    setIsError(false)
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const email = data.get("email") as string
    try {
      const resp = await forgotPassword({email}).unwrap()
      console.log("resp ",resp);
      setIsSuccess(true)
      setTimeout(() => navigate("/"), 3000)
    } catch (e) {
      setIsError(true)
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
                    <h1 className="heading-style-h2">Forgot Password</h1>
                  </div>
                  <p className="text-size-medium">Confirm your email adress</p>
                </div>
              </div>
              <div className="signup2_form-block w-form">
                <form onSubmit={handleSubmit} id="wf-form-Sign-up-Form-2" name="wf-form-Sign-up-Form-2" data-name="Sign up Form 2"   method="POST" className="signup2_form" data-wf-page-id="652eafd655c2b0e85596746e" data-wf-element-id="32379367-555c-edc2-e3de-37309e2d22c2">
                  <div className="form-field-wrapper">
                    <input type="email" className="form-input w-input" maxLength={256} name="email" data-name="Sign Up Form 2 Email" placeholder="Email" id="Sign-up-Form-2-Email" required /></div>
                  <div id="w-node-f81b0d27-a1fb-2137-3a09-3ddb9304b708-5596746e" className="button-group is-center">
                    <input type="submit" value="Send" data-wait="Please wait..." className="button max-width-full w-button"/></div>
                </form>
                { isSuccess && (
                    <div className="success-message w-form-done">
                    <div className="success-text">We have sent reset password link to your email.</div>
                    </div>
                 )}
                { isError && (
                <div className="error-message w-form-fail">
                  <div className="error-text">Invalid user , please try with correct entry</div>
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
export default ForgotPassword