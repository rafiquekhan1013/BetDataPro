import { useState } from "react"
import { useNavigate, NavLink, useLocation } from "react-router-dom"
import { useUserLoginMutation } from "../services/auth.service"

const LoginComponent = () =>{
    const location = useLocation();
    const [userLogin] = useUserLoginMutation()
    const [isError, setIsError] = useState(false)
    const [error, setError] = useState()
    const navigate = useNavigate()
    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
      setIsError(false)
      event.preventDefault()
      const data = new FormData(event.currentTarget)
      const email = data.get("email") as string
      const password = data.get("password") as string
  
      try {
        const resp = await userLogin({
          email,
          password,
        }).unwrap()
        const baSlug = resp.data.clientBa ? resp.data.clientBa.slug : "studies"
        const accessToken = resp.Authorization
        localStorage.setItem("accessToken", accessToken)
        if(baSlug != "studies") localStorage.setItem("baSlug", baSlug)
        if(location.pathname == '/login') {
            setTimeout(() => { navigate(`/${baSlug == 'playcan' ? 'studies': baSlug}`) } ,3000)
         }else{
          if(location.pathname == '/studies') {
            window.location.href = `${window.location.origin.toString()}/${baSlug == 'playcan' ? 'studies': baSlug}`
          }else{
            window.location.reload();
          }
           
         }
      } catch (e:any) {
        setError(e.data.message)
        setIsError(true)
      }
    }
    
    return (
        <div className="max-width-small align-center">
        <div className="margin-bottom margin-large">
          <div className="text-align-center">
            <div className="margin-bottom margin-small">
              <h1 className="heading-style-h2">Log In</h1>
            </div>
            <p className="text-size-medium">Login to explore BetData Pro</p>
          </div>
        </div>
        <div className="signup2_form-block w-form">
          <form onSubmit={handleSubmit} id="wf-form-Sign-up-Form-2" name="wf-form-Sign-up-Form-2" data-name="Sign up Form 2"   method="POST" className="signup2_form" data-wf-page-id="652eafd655c2b0e85596746e" data-wf-element-id="32379367-555c-edc2-e3de-37309e2d22c2">
            <div className="form-field-wrapper">
              <input type="email" className="form-input w-input" maxLength={256} name="email" data-name="Sign Up Form 2 Email" placeholder="Email" id="Sign-up-Form-2-Email" required /></div>
            <div className="form-field-wrapper">
              <input type="password" className="form-input w-input" maxLength={256} name="password" data-name="Sign Up Form 2 Password" placeholder="Password" id="Sign-Up-Form-2-Password" required /></div>
            <div id="w-node-f81b0d27-a1fb-2137-3a09-3ddb9304b708-5596746e" className="button-group is-center">
              <input type="submit" value="Log In" data-wait="Please wait..." className="button max-width-full w-button"/></div>
              <div id="w-node-_5c58c4b6-fdb5-90db-9fe9-0288bb87b43c-e93e0b06">
                <NavLink to="/forgot-password" className="signup2_logo-link w-nav-brand">Forgot password?</NavLink></div>
          </form>
          { isError && (
          <div className="error-message w-form-fail">
            <div className="error-text">{error}</div>
          </div>
          )}
        </div>
      </div>
    )
}
export default LoginComponent