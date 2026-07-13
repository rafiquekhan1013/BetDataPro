import { useNavigate } from "react-router-dom"
import { Layout } from "../../components/layout"
import { useState } from "react"
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useUserUpdatePasswordMutation } from "../../services/surveyApi"

const Account = () => {
  const navigate = useNavigate()
  const [userResetPassword] = useUserUpdatePasswordMutation()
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
    if (Data.password !== Data.cpassword) {
      setIsError(true)
      setError("Passwords don't match.");
      return ;
    } 
    const data = new FormData(event.currentTarget)
    const old_password = data.get("oldPassword") as string
    const new_password = data.get("password") as string
    try {
       await userResetPassword({
        old_password,
        new_password,
      }).unwrap()
      setIsSuccess(true)
      setTimeout(() => navigate("/login"), 3000)
    } catch (e:any) {
      setIsError(true)
      setError(e.data.message ? e.data.message : "oops something went wrong please try lator")
    }
  }
    return (
    <Layout>
        <header className="section_header46">
        <div className="padding-global">
          <div className="container-large">
            <div className="padding-section-large-2">
              <div className="max-width-large">
                <div className="margin-bottom margin-small">
                  <h1>Manage Your Account</h1>
                </div>
                <p className="text-size-medium">Update your personal information, email, and password for your account.</p>
              </div>
            </div>
          </div>
        </div>
      </header>
      <section className="section_contact5">
        <div className="padding-global">
          <div className="container-large">
            <div className="padding-section-large-2">
              <div className="w-layout-grid contact5_component">
                <div className="contact5_content">
                  <div className="margin-bottom margin-medium">
                    <div className="margin-bottom margin-small">
                      <h2>Change Details</h2>
                    </div>
                    <p className="text-size-medium">Update your account password here</p>
                  </div>
                </div>
                <div className="contact5_form-block w-form">
                  <form id="wf-form-Contact-5-Password" onSubmit={handleSubmit} name="wf-form-Contact-5-Password" data-name="Contact 5 Password" method="POST" className="contact5_form" data-wf-page-id="652eafd655c2b0e85596745b" data-wf-element-id="ab9adee4-9b7d-0a3f-b56f-ccf4b9b2eb63">
                    <div className="form-field-wrapper">
                        <label htmlFor="Contact-5-Email" className="field-label">Current Password</label>
                        <input type="password" className="form-input w-input" maxLength={256} name="oldPassword" data-name="Contact 5 Email" placeholder="" id="Contact-5-Email" required  />
                    </div>
                    <div className="form-field-wrapper">
                      <label htmlFor="Contact-5-Password-2" className="field-label">New Password</label><input type="password" className="form-input w-input" maxLength={256} name="password" data-name="Contact 5 Password" placeholder="" id="Contact-5-Password-2" required onChange={handleInputChange}/>
                    </div>
                    <div className="form-field-wrapper">
                      <label htmlFor="Contact-5-Password-3" className="field-label">Confirm New Password</label>
                      <input type="password" className="form-input w-input" maxLength={256} name="cpassword" data-name="Contact 5 Password" placeholder="" id="Contact-5-Password-3" required onChange={handleInputChange}/>
                    </div>
                    <input type="submit" value="Save" data-wait="Please wait..." id="w-node-ab9adee4-9b7d-0a3f-b56f-ccf4b9b2eb77-5596745b" className="button w-button"/>
                  </form>
                  { isSuccess && (
                    <div className="success-message w-form-done">
                    <div className="success-text">Your password has been updated.</div>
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
        </div>
      </section>
      <section className="section_faq5">
        <div id="faq" className="padding-global">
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
              <div className="text-size-medium text-weight-bold black">Can anyone apply to become a Betdata Pro Market Research Agent?</div>
              </AccordionSummary>
              <AccordionDetails>
              <div className="margin-bottom margin-small">
              <p>Yes! Anyone can apply to become a Betdata Pro Market Research Agent. There are a few mandatory requirements to be considered for the position:1. Must be 19+2. Must be a Canadian Citizen and be located in Canada at the time of completion.3. Studies are for first time players only. If you already have an account on a particular site, you won’t be able to participate in that study, but can still participate in other site studies that you aren’t already a member on.</p>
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
              <p>Yes, you need to place a real money bet to experience the site in full and provide accurate feedback for the study. Each study will outline specifically what the required bet amount is. But don’t worry, all bet expenses are re-imbursed in addition to your compensation upon completion of the study.</p>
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
              <p>Compensation will vary from study to study, however most studies pay between $30 - $200 each.</p>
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
            <Accordion>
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
            </Accordion>
              
            </div>
          </div>
        </div>
      </section>
    </Layout>
    )
}

export default Account