import { Layout } from "../../components/layout"
import Logo from "../../assets/images/BetDataPro-Logo.png"
import { NavLink } from "react-router-dom"
import SignupComponent from "../../components/SingupComponent"
const Signup = () => {
    return (
        <Layout>
          <section className="section_signup2">
            <div className="padding-global ">
              <div className="signup2_component">
                <div className="signup2_navbar">
                    <NavLink to="/" className="signup2_logo-link w-nav-brand">
                        <img src={Logo} loading="lazy" alt="" width="100px"/>
                    </NavLink>
                  <div><span className="hide-mobile-landscape">Already have an account?</span>
                  <NavLink to="/login" className="text-style-link"> Log In</NavLink>
                  </div>
                </div>
                 <SignupComponent />
              </div>
            </div>
          </section>
       </Layout>
     )
}
export default Signup