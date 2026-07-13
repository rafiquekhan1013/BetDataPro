import { useEffect, useState } from "react";
import Logo from "../../assets/images/BetDataPro-Logo.png"
import { NavLink } from "react-router-dom";
import Drawer from '@mui/material/Drawer';
import { Navbar } from "./Navbar";
interface Props {
    window?: () => Window;
  }
const drawerWidth = 240;

export const Header = (props: Props) => {
    useEffect(()=> {
        // const script2 = document.createElement("script");
        // script2.src = "./src/assets/scripts/jquery.js";
        // script2.type = "text/javascript";
        // script2.async = false;
        // document.body.appendChild(script2);
        // const script = document.createElement("script");
        // script.src = "./src/assets/scripts/webflow.js";
        // script.type = "text/javascript";
        // script.async = false;
        // document.body.appendChild(script);
        
    },[])
    const { window } = props;
    const [mobileOpen, setMobileOpen] = useState(false);
    const handleDrawerToggle = () => {
      setMobileOpen(!mobileOpen);
    };
    const container = window !== undefined ? () => window().document.body : undefined;
   
    return (
        <div data-animation="default" className="navbar7_component w-nav" data-easing2="ease" fs-scrolldisable-element="smart-nav" data-easing="ease" data-collapse="medium" data-w-id="70aa16fd-6d04-f73d-1876-281f70829243" role="banner" data-duration="400">
            <div className="navbar7_container">
                <NavLink to="/" aria-current="page" className="navbar7_logo-link w-nav-brand w--current">
                <img src={Logo} loading="lazy" alt="" className="navbar7_logo" width="70px" />
                </NavLink>
                <Navbar />
                <div className="navbar7_menu-button w-nav-button">
                    <div className="menu-icon" onClick={handleDrawerToggle}>
                        <div className="menu-icon_line-top"></div>
                        <div className="menu-icon_line-middle">
                            <div className="menu-icon_line-middle-inner"></div>
                        </div>
                        <div className="menu-icon_line-bottom"></div>
                    </div>
                </div>
                <Drawer
                    container={container}
                    variant="temporary"
                    open={mobileOpen}
                    onClose={handleDrawerToggle}
                    ModalProps={{
                        keepMounted: true, // Better open performance on mobile.
                    }}
                    sx={{
                        display: { xs: 'block', sm: 'none' },
                        '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
                    }}> 
                    <Navbar />
                </Drawer>
            </div>
       </div>
    )
}
    
    
  
