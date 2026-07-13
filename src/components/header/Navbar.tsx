import { NavLink, useNavigate } from "react-router-dom"
import { useAuth } from "../../hooks/useAuth"
import User from "../../assets/images/user.svg"
import { StudiesMenu } from "./StudiesMenu"

export const Navbar = () => {
    const { isAuthenticated,baSlug } = useAuth()
    const navigate = useNavigate()
    const handleLogout = () =>{
        localStorage.removeItem("accessToken")
        localStorage.removeItem("baSlug")
        navigate("/")
    }
    return (
        <nav role="navigation" className="navbar7_menu w-nav-menu">
            <div className="navbar7_menu-left">
                 <NavLink to="/#How-it-works" className="navbar7_link w-nav-link">How it works</NavLink>
                 <NavLink to="/survey" className="navbar7_link w-nav-link">
                  Survey
                </NavLink>
                {/* <NavLink to="/igaming-operators" className="navbar7_link w-nav-link">
                Become a BetLab partner
                </NavLink> */}
                <StudiesMenu label="Active Studies" isAuthenticated={isAuthenticated} baSlug={baSlug} className="navbar7_link w-nav-link" />
                {/* <NavLink to="/studies" className="navbar7_link w-nav-link">
                Active Studies
                </NavLink> */}
            </div>
            <div className="navbar7_menu-right">
            {!isAuthenticated && 
                <>
                <NavLink to="/sign-up" className="button is-secondary is-small is-alternate w-button">
                            Sign Up
                </NavLink>
                <NavLink to="/login" className="button is-small is-black is-alternate w-button">
                                Login
                </NavLink></>
                }
                {
                isAuthenticated &&
                <>
                    <NavLink to="/account" >
                    <img src={User} alt="" />
                    </NavLink>
                    <div onClick={handleLogout} id="w-node-_336be75c-ab2b-838b-5642-972b6cc863df-55967474" className="rl-styleguide_label">Logout</div>
                </>
                }
            </div>
     </nav>
    )
}