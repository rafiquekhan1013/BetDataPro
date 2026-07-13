import { Layout } from "../../components/layout"
import Banner from "../../assets/images/BetDataPro-WebsitePhoto.jpg"
import Banner1 from "../../assets/images/BetDataPro-WebsitePhoto.jpg"
import Banner2 from "../../assets/images/BetDataPro-WebsitePhoto.jpg"
import Banner3 from "../../assets/images/BetDataPro-WebsitePhoto.jpg"
import Banner4 from "../../assets/images/BetDataPro-WebsitePhoto.jpg"
import UserList from "../../assets/images/UserList.svg"
import GameController from "../../assets/images/GameController.svg"
import ChatTeardropText from "../../assets/images/ChatTeardropText.svg"
import PlaceholderImage from "../../assets/images/Placeholder-Image.png"
import { useAuth } from "../../hooks/useAuth"
import { NavLink } from "react-router-dom"
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Carousel from 'react-material-ui-carousel'
import Plus19Logo from "../../assets/images/plus19.svg"
import ConnexLogo from "../../assets/images/GAMBLING_THERAPY-logo.png"
// import ConnexLogo from "../../assets/images/connexLogo.svg"
import OntarioLogo from "../../assets/images/responsablegamingcouncil.jpg"
// import OntarioLogo from "../../assets/images/logo_ontario.png"
import { StudiesMenu } from "../../components/header/StudiesMenu"

const Banners = `${Banner1} 500w,${Banner2} 800w,${Banner3} 1080w,${Banner4} 1600w`
const Home = () => {
  const { isAuthenticated,baSlug } = useAuth()
  
    return (
        <Layout>
         <header className="section_header26">
        <div className="padding-global">
          <div className="container-large">
            <div className="padding-section-large">
              <div className="header26_component">
                <div className="margin-bottom margin-xxlarge">
                  <div className="text-align-center">
                    <div className="max-width-large">
                      <div className="margin-bottom margin-small">
                        <h1>BetData Pro – Authentic Insights from  <span className="text-span-7">Real Players</span></h1>
                      </div>
                      <p className="text-size-medium"><strong className="bold-text">Welcome to BetData Pro, Canada’s groundbreaking platform for direct-to-consumer iGaming market research. Our goal is to improve the Canadian iGaming experience by leveraging authentic player feedback and insights.</strong></p>
                      <div className="margin-top margin-medium">
                        <div className="button-group is-center">
                          {isAuthenticated ? 
                          (<StudiesMenu label="View Offers" className="button w-button" isAuthenticated={isAuthenticated} baSlug={baSlug} />)
                          :
                          (<NavLink to="/sign-up" className="button w-button">
                          Join
                          </NavLink>)
                          }
                          <a href="#How-it-works" className="button is-secondary w-button customeButton">Learn More</a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="header26_image-wrapper">
                    <img src={Banner} srcSet={Banners} loading="eager"  alt="" sizes="(max-width: 479px) 90vw, 70vw" className="header26_image"/></div>
              </div>
            </div>
          </div>
        </div>
      </header>
      <section className="section_logo1">
        <div className="padding-global">
          <div className="container-large">
            <div className="padding-section-medium">
              
              <div className="logo1_component">
                <img src={OntarioLogo} loading="lazy" alt="" className="logo1_logo"/>
                <img src={ConnexLogo} loading="lazy" alt="" className="logo1_logo"/>
                <img src={Plus19Logo} loading="lazy" alt="" className="logo1_logo"/>
                </div>
              {/* <div className="margin-bottom margin-medium new">
                <div className="text-align-center">
                  <div className="max-width-large align-center">
                    <h3 className="text-size-medium grey blue">Interested in becoming a BetLab iGaming partner? <br/><span className="text-span-8"><NavLink to='/igaming-operators'>Click here</NavLink></span></h3>
                  </div>
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </section>
      <section id="How-it-works" className="section_layout253">
        <div className="padding-global mobile">
          <div className="container-large">
            <div className="padding-section-large">
              <div className="w-layout-grid layout253_component">
                <div className="layout253_content">
                  <div className="margin-bottom margin-xsmall">
                    <div className="text-weight-semibold">DISCOVER</div>
                  </div>
                  <div className="margin-bottom margin-small">
                    <h2>How Betdata Pro Works: <span className="text-span-5">: 3 Easy Steps</span></h2>
                  </div>
                  <p className="text-size-medium black">BetData is Canada's premier direct-to-consumer iGaming market research platform. Our goal is to improve the Canadian iGaming market through enhanced information. We enlist real sports bettors to evaluate and review Canadian iGaming websites, offering unbiased feedback on their experiences. iGaming operators then analyze this feedback to enhance their online platforms.</p>
                  <div className="margin-top margin-medium">
                    <div className="button-group">
                      { !isAuthenticated  && 
                       <NavLink to="/sign-up" className="button w-button">Join</NavLink> 
                      }
                      <a href="#" className="button is-link is-icon w-inline-block">
                        <div>Get Started</div>
                        <div className="icon-embed-xxsmall w-embed">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6 3L11 8L6 13" stroke="CurrentColor" strokeWidth="1.5"></path>
                          </svg>
                          </div>
                      </a>
                    </div>
                  </div>
                </div>
                <div className="w-layout-grid layout253_list">
                  <div className="layout253_item">
                    <div className="margin-bottom margin-small">
                        <img src={UserList} loading="lazy" alt="" className="icon-1x1-medium"/>
                        </div>
                    <div className="margin-bottom margin-small">
                      <h3 className="heading-style-h4"><span className="text-span">Step 1:</span> Receive a Referral to BetData from a Friend</h3>
                    </div>
                    <p>To participate, you must be referred by a certified Betdata Pro Representative. This allows access to testing and survey opportunities for iGaming Websites.</p>
                  </div>
                  <div className="layout253_item">
                    <div className="margin-bottom margin-small">
                        <img src={GameController} loading="lazy" alt="" className="icon-1x1-medium"/></div>
                    <div className="margin-bottom margin-small">
                      <h3 className="heading-style-h4"><span className="text-span-2">Step 2:</span> Register and Play on iGaming Websites</h3>
                    </div>
                    <p>Register on various iGaming websites to explore their features and services.</p>
                  </div>
                  <div className="layout253_item">
                    <div className="margin-bottom margin-small">
                        <img src={ChatTeardropText} loading="lazy" alt="" className="icon-1x1-medium"/></div>
                    <div className="margin-bottom margin-small">
                      <h3 className="heading-style-h4"><span className="text-span-3">Step 3:</span> Submit Honest Review</h3>
                    </div>
                    <p>Complete short and simple feedback surveys to share your experience.</p>
                  </div>
                  {/* <div className="layout253_item">
                    <div className="margin-bottom margin-small">
                        <img src={HandCoins} loading="lazy" alt="" className="icon-1x1-medium"/></div>
                    <div className="margin-bottom margin-small">
                      <h3 className="heading-style-h4"><span className="text-span-4">Step 4:</span> Receive Compensation</h3>
                    </div>
                    <p>Get compensated for your time and valuable insights.</p>
                  </div> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section_testimonial10">
        <div className="padding-global mobile">
          <div className="container-large">
            <div className="padding-section-large">
            <Carousel
            PrevIcon={<div className="testimonial10_arrow hide-mobile-landscape w-slider-arrow-left">
            <div className="testimonial10_arrow-icon w-embed"><svg width="100%" height="100%" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3.31066 8.75001L9.03033 14.4697L7.96967 15.5303L0.439339 8.00001L7.96967 0.469676L9.03033 1.53034L3.31066 7.25001L15.5 7.25L15.5 8.75L3.31066 8.75001Z" fill="currentColor"></path>
              </svg></div>
          </div>}
            NextIcon={<div className="testimonial10_arrow hide-mobile-landscape w-slider-arrow-right">
            <div className="testimonial10_arrow-icon w-embed"><svg width="100%" height="100%" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12.6893 7.25L6.96967 1.53033L8.03033 0.469666L15.5607 8L8.03033 15.5303L6.96967 14.4697L12.6893 8.75H0.5V7.25H12.6893Z" fill="currentColor"></path>
              </svg></div>
          </div>}
            > 
            <div className="testimonial10_slide w-slide">
                    <div className="testimonial10_content">
                      <div className="testimonial10_rating-wrapper">
                        <div className="testimonial10_rating-icon">
                          <div className="icon-embed-xsmall star w-embed"><svg width="100%" viewBox="0 0 18 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M8.16379 0.551109C8.47316 -0.183704 9.52684 -0.183703 9.83621 0.551111L11.6621 4.88811C11.7926 5.19789 12.0875 5.40955 12.426 5.43636L17.1654 5.81173C17.9684 5.87533 18.294 6.86532 17.6822 7.38306L14.0713 10.4388C13.8134 10.6571 13.7007 10.9996 13.7795 11.3259L14.8827 15.8949C15.0696 16.669 14.2172 17.2809 13.5297 16.8661L9.47208 14.4176C9.18225 14.2427 8.81775 14.2427 8.52793 14.4176L4.47029 16.8661C3.7828 17.2809 2.93036 16.669 3.11727 15.8949L4.22048 11.3259C4.29928 10.9996 4.18664 10.6571 3.92873 10.4388L0.317756 7.38306C-0.294046 6.86532 0.0315611 5.87533 0.834562 5.81173L5.57402 5.43636C5.91255 5.40955 6.20744 5.19789 6.33786 4.88811L8.16379 0.551109Z" fill="currentColor"></path>
                            </svg></div>
                        </div>
                        <div className="testimonial10_rating-icon">
                          <div className="icon-embed-xsmall star w-embed"><svg width="100%" viewBox="0 0 18 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M8.16379 0.551109C8.47316 -0.183704 9.52684 -0.183703 9.83621 0.551111L11.6621 4.88811C11.7926 5.19789 12.0875 5.40955 12.426 5.43636L17.1654 5.81173C17.9684 5.87533 18.294 6.86532 17.6822 7.38306L14.0713 10.4388C13.8134 10.6571 13.7007 10.9996 13.7795 11.3259L14.8827 15.8949C15.0696 16.669 14.2172 17.2809 13.5297 16.8661L9.47208 14.4176C9.18225 14.2427 8.81775 14.2427 8.52793 14.4176L4.47029 16.8661C3.7828 17.2809 2.93036 16.669 3.11727 15.8949L4.22048 11.3259C4.29928 10.9996 4.18664 10.6571 3.92873 10.4388L0.317756 7.38306C-0.294046 6.86532 0.0315611 5.87533 0.834562 5.81173L5.57402 5.43636C5.91255 5.40955 6.20744 5.19789 6.33786 4.88811L8.16379 0.551109Z" fill="currentColor"></path>
                            </svg></div>
                        </div>
                        <div className="testimonial10_rating-icon">
                          <div className="icon-embed-xsmall star w-embed"><svg width="100%" viewBox="0 0 18 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M8.16379 0.551109C8.47316 -0.183704 9.52684 -0.183703 9.83621 0.551111L11.6621 4.88811C11.7926 5.19789 12.0875 5.40955 12.426 5.43636L17.1654 5.81173C17.9684 5.87533 18.294 6.86532 17.6822 7.38306L14.0713 10.4388C13.8134 10.6571 13.7007 10.9996 13.7795 11.3259L14.8827 15.8949C15.0696 16.669 14.2172 17.2809 13.5297 16.8661L9.47208 14.4176C9.18225 14.2427 8.81775 14.2427 8.52793 14.4176L4.47029 16.8661C3.7828 17.2809 2.93036 16.669 3.11727 15.8949L4.22048 11.3259C4.29928 10.9996 4.18664 10.6571 3.92873 10.4388L0.317756 7.38306C-0.294046 6.86532 0.0315611 5.87533 0.834562 5.81173L5.57402 5.43636C5.91255 5.40955 6.20744 5.19789 6.33786 4.88811L8.16379 0.551109Z" fill="currentColor"></path>
                            </svg></div>
                        </div>
                        <div className="testimonial10_rating-icon">
                          <div className="icon-embed-xsmall star w-embed"><svg width="100%" viewBox="0 0 18 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M8.16379 0.551109C8.47316 -0.183704 9.52684 -0.183703 9.83621 0.551111L11.6621 4.88811C11.7926 5.19789 12.0875 5.40955 12.426 5.43636L17.1654 5.81173C17.9684 5.87533 18.294 6.86532 17.6822 7.38306L14.0713 10.4388C13.8134 10.6571 13.7007 10.9996 13.7795 11.3259L14.8827 15.8949C15.0696 16.669 14.2172 17.2809 13.5297 16.8661L9.47208 14.4176C9.18225 14.2427 8.81775 14.2427 8.52793 14.4176L4.47029 16.8661C3.7828 17.2809 2.93036 16.669 3.11727 15.8949L4.22048 11.3259C4.29928 10.9996 4.18664 10.6571 3.92873 10.4388L0.317756 7.38306C-0.294046 6.86532 0.0315611 5.87533 0.834562 5.81173L5.57402 5.43636C5.91255 5.40955 6.20744 5.19789 6.33786 4.88811L8.16379 0.551109Z" fill="currentColor"></path>
                            </svg></div>
                        </div>
                        <div className="testimonial10_rating-icon">
                          <div className="icon-embed-xsmall star w-embed"><svg width="100%" viewBox="0 0 18 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M8.16379 0.551109C8.47316 -0.183704 9.52684 -0.183703 9.83621 0.551111L11.6621 4.88811C11.7926 5.19789 12.0875 5.40955 12.426 5.43636L17.1654 5.81173C17.9684 5.87533 18.294 6.86532 17.6822 7.38306L14.0713 10.4388C13.8134 10.6571 13.7007 10.9996 13.7795 11.3259L14.8827 15.8949C15.0696 16.669 14.2172 17.2809 13.5297 16.8661L9.47208 14.4176C9.18225 14.2427 8.81775 14.2427 8.52793 14.4176L4.47029 16.8661C3.7828 17.2809 2.93036 16.669 3.11727 15.8949L4.22048 11.3259C4.29928 10.9996 4.18664 10.6571 3.92873 10.4388L0.317756 7.38306C-0.294046 6.86532 0.0315611 5.87533 0.834562 5.81173L5.57402 5.43636C5.91255 5.40955 6.20744 5.19789 6.33786 4.88811L8.16379 0.551109Z" fill="currentColor"></path>
                            </svg></div>
                        </div>
                      </div>
                      <div className="margin-vertical margin-medium">
                        <div className="heading-style-h5">&quot;Being a BetData Pro Agent has been amazing! I get to discover and try out new iGaming platforms and support a Canadian company!&quot;</div>
                      </div>
                      <div className="testimonial10_client">
                        <div className="testimonial10_client-image-wrapper">
                          <img src={PlaceholderImage} loading="lazy" alt="" className="testimonial10_client-image"/></div>
                        <div className="testimonial10_client-info">
                          <p className="text-weight-semibold footer">Jed Jefferson</p>
                          <p className="gray">BetData Pro Market Research Agent</p>
                        </div>
                      </div>
                    </div>
            </div>
            </Carousel>
            </div>
          </div>
        </div>
      </section>
      <section className="section_faq1">
        <div id="faq" className="padding-global mobile">
          <div className="container-small">
            <div className="padding-section-large">
              <div className="margin-bottom margin-xxlarge">
                <div className="text-align-center">
                  <div className="max-width-large">
                    <div className="margin-bottom margin-small">
                      <h2>FAQs</h2>
                    </div>
                  </div>
                </div>
              </div>
            <Accordion>
              <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel1a-content"
              id="panel1a-header"
              >
              <div className="text-size-medium text-weight-bold black">Is Participation as a BetData Market Research Agent limited to specific individuals?</div>
              </AccordionSummary>
              <AccordionDetails>
              <div className="margin-bottom margin-small">
              <p>There are a few mandatory requirements to be considered for the position:
                <ul>
                  <li>1. Must be 19+</li>
                  <li>2. Must be a Canadian Citizen at the time of completion.</li>
                  <li>3. Must be physically located within the Province of Ontario to participate in studies involving licensed Ontario sites at the time of completion.</li>
                  <li>4. Must be a first-time registrant and player for each study. If you already have previously created an account for a particular site, you are not eligible to participate in that study, but you can still participate in other studies on sites for which you have not yet registered.</li>
                  <li>5. Must be referred by an accredited Betdata Pro Representative to join.</li>
                </ul>
                </p>
              </div>
              </AccordionDetails>
            </Accordion>
            <Accordion>
              <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel2a-content"
              id="panel2a-header"
              >
              <div className="text-size-medium text-weight-bold black">How many market research studies can I participate in?</div>
              </AccordionSummary>
              <AccordionDetails>
              <div className="margin-bottom margin-small">
                <p>As many as you qualify for! Note that Agents can only participate in a particular study one time.</p>
              </div>
              </AccordionDetails>
            </Accordion>
            <Accordion>
            <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel3a-content"
            id="panel3a-header"
            >
            <div className="text-size-medium text-weight-bold black">Do I have to place a bet to participate in the market research study?</div>
            </AccordionSummary>
            <AccordionDetails>
            <div className="margin-bottom margin-small">
              <p>Yes, you need to place a real money bet to experience the site in full and provide accurate feedback for the study.</p>
            </div>
            </AccordionDetails>
            </Accordion>
            <Accordion>
            <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel4a-content"
            id="panel4a-header"
            >
            <div className="text-size-medium text-weight-bold black">How much am I compensated per study?</div>
            </AccordionSummary>
            <AccordionDetails>
            <div className="margin-bottom margin-small">
              <p>Compensation varies from study to study, depending on the number of features you are
testing and the amount of time required to complete the study.</p>
            </div>
            </AccordionDetails>
            </Accordion>
            <Accordion>
            <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel5a-content"
            id="panel5a-header"
            >
            <div className="text-size-medium text-weight-bold black">How am I compensated?</div>
            </AccordionSummary>
            <AccordionDetails>
            <div className="margin-bottom margin-small">
              <p>We have a variety of payment options available for our Market Research Agents, including PayPal, Interac E-Transfer, and Direct Deposit.</p>
            </div>
            </AccordionDetails>
            </Accordion>
            {/* <Accordion>
            <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel6a-content"
            id="panel6a-header"
            >
            <div className="text-size-medium text-weight-bold black">What am I being paid for?</div>
            </AccordionSummary>
            <AccordionDetails>
            <div className="margin-bottom margin-small">
              <p>You are being paid for providing your time and insight, which in turn helps iGaming operators improve their user experiences.</p>
            </div>
            </AccordionDetails>
            </Accordion> */}
              
            </div>
          </div>
        </div>
      </section>
    </Layout>
    )
}

export default Home