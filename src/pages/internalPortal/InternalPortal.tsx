import { Layout } from "../../components/layout"
import Banner from "../../assets/images/anastasia-nelen-7Nj2lrn1fAg-unsplash.jpg"
import { NavLink } from "react-router-dom"
// import {States} from "../../types"
import { useAuth } from "../../hooks/useAuth"
import PopupModal from "../../components/PopupModal"
import { useGetStatesListQuery } from "../../services/provider.service"
import { useEffect, useState } from "react"
const InternalPortal = () => {
  const sitename = window.location.hostname
  const { isAuthenticated } = useAuth()
  const {isSuccess ,data } = useGetStatesListQuery()
  const [states,setStates] = useState([]);
  useEffect(()=>{
    if(isSuccess) {
       const filter =  'LOCATION' ;
      const locations:any =  data.data.filter((item: { type: string,slug:string }) => item.type == filter && item.slug == 'ca')
      setStates(locations)
    }
  },[isSuccess,data,sitename])
    return (
        <Layout>
          {!isAuthenticated && <PopupModal /> }
        <section className="section_cta27">
        <div className="padding-global mobile">
          <div className="container-small">
            <div className="padding-section-medium">
              <div className="text-align-center">
                <div className="margin-bottom margin-small">
                  <h2 className="text-color-white">Start Your Survey Now</h2>
                </div>
                <p className="text-size-medium text-color-white">Share your feedback and get compensated for your time and insights</p>
                <div className="margin-top margin-medium">
                  <div className="button-group is-center">
                    <NavLink to="/survey" className="button w-button">Start</NavLink>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="cta27_background-image-wrapper">
          <div className="image-overlay-layer"></div>
          <img src={Banner} loading="lazy" sizes="100vw"  alt="" className="cta27_background-image" />
        </div>
      </section>
      <header className="section_header46"></header>
      <section className="section_portfolio6">
        <div className="padding-global">
          <div className="container-medium">
            <div className="padding-section-medium">
              <div className="margin-bottom margin-medium">
                <div className="text-align-center">
                  <div className="max-width-large align-center">
                    <div className="margin-bottom margin-small">
                      <h2>Where are you located ?</h2>
                    </div>
                    <p className="text-size-medium">Explore our curated selection of top iGaming operators</p>
                  </div>
                </div>
              </div>
              <div className="portfolio5_component">
                <div className="text-align-center">
                  {states.map((state:any) => {
                    return (
                        <NavLink  to={`/${state.slug}`} key={state.slug} className="button w-button margin-xxsmall">
                            <div className="option">{state.label} </div>
                        </NavLink>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
    )
}

export default InternalPortal