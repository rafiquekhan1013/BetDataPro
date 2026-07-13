import { Layout } from "../../components/layout"
import Logo from "../../assets/images/BetDataPro-Logo.png"
import { NavLink } from "react-router-dom"

import LoginComponent from "../../components/LoginComponent"

const Login = () => {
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
             <LoginComponent />
            
          </div>
        </div>
      </section>
    </Layout>
  )
}
export default Login