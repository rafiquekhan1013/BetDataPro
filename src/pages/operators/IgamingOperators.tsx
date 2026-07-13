import { Layout } from "../../components/layout"
import Banner from "../../assets/images/anastasia-nelen-7Nj2lrn1fAg-unsplash.jpg"
import { useNavigate } from "react-router-dom"
import { useState } from "react"
import { useSendIgamingRequestMutation } from "../../services/surveyApi"
const IGamingOperators = () => {
  const navigate = useNavigate()
  const [isError, setIsError] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [sendIgamingRequest] = useSendIgamingRequestMutation()

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    setIsError(false)
    setError('');
    event.preventDefault()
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
        name,
        company_name,
        email,
        message,
      } = formValues
      await sendIgamingRequest({name,company_name,email,message}).unwrap()
      setIsSuccess(true)
      setTimeout(() => { navigate("/") } ,3000)
      
    } catch (e:any) {
      setSubmitting(false)
      setIsError(true)
      setError(e.data.message ? e.data.message : "Something wrong please try later")
    }
  }

    return (
      <Layout>
        <header className="section_header5">
        <div className="padding-global mobile">
          <div className="container-large">
            <div className="header5_content">
              <div className="padding-section-large">
                <div className="max-width-medium">
                  <div className="margin-bottom margin-small">
                    <h1 className="text-color-white">Join Betdata Pro Today</h1>
                  </div>
                  <p className="text-size-medium text-color-white">Are you a Canadian iGaming Operator looking to grow your player base and improve your user experience? Become a Betdata Pro partner today and someone from our team can get in touch to discuss how Betdata Pro can enhance your platform.</p>
                  <div className="margin-top margin-medium">
                    <div className="button-group">
                      {/* <a href="sign-up.html" className="button w-button">Sign Up</a> */}
                      <a href="#iGaming---Learn-More" className="button w-button">Learn More</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="header5_background-image-wrapper">
          <div className="image-overlay-layer"></div>
          <img src={Banner} loading="eager" sizes="100vw"  alt="" className="header5_background-image" />
        </div>
      </header>
      <section id="iGaming---Learn-More" className="section_signup2">
            <div className="padding-global">
              <div className="signup2_component">
                <div className="max-width-small align-center">
                  <div className="margin-bottom margin-large">
                    <div className="text-align-center">
                      <div className="margin-bottom margin-small">
                        <h1 className="heading-style-h2">Sign Up</h1>
                      </div>
                      {/* <p className="text-size-medium">Lorem ipsum dolor sit amet adipiscing elit. </p> */}
                    </div>
                  </div>
                  <div className="signup2_form-block w-form">
                  <form  onSubmit={handleSubmit} id="wf-form-Sign-up-Form-2" name="wf-form-Sign-up-Form-2" data-name="Sign up Form 2" method="POST" className="signup2_form" data-wf-page-id="653414ba7a7f1db2e93e0b06" data-wf-element-id="32379367-555c-edc2-e3de-37309e2d22c2">
                  <div className="form-field-wrapper">
                    <input type="text" className="form-input w-input" maxLength={256} name="name" data-name="Sign Up Form 2 Email 2" placeholder="Name" id="Sign-up-Form-2-Email-3" required/>
                  </div>
                  <div className="form-field-wrapper">
                    <input type="text" className="form-input w-input" maxLength={256} name="company_name" data-name="Sign Up Form 2 Email 2" placeholder="Company Name" id="Sign-up-Form-2-Email-2" required/>
                  </div>
                  <div className="form-field-wrapper">
                    <input type="email" className="form-input w-input" maxLength={256} name="email" data-name="Sign Up Form 2 Email" placeholder="Email" id="Sign-up-Form-2-Email" required/>
                  </div>
                  <div className="form-field-wrapper">
                    <textarea  className="form-input w-input" maxLength={500} name="message" data-name="Sign Up Form 2 Email" placeholder="Message" id="Sign-up-Form-2-Email" required></textarea>
                  </div>
                 
                  <input type="submit" value={!submitting ? "Send" : "Please wait"} className="button max-width-full w-button"/>
                </form>
                {isSuccess && 
                  <div className="success-message w-form-done">
                  <div className="success-text">Thank you! Your submission has been successfull .Our team will contact you soon. redirecting...!</div>
                </div>
                }
                    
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

export default IGamingOperators