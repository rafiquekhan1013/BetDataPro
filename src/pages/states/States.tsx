import { useEffect } from "react"
import { useNavigate } from "react-router-dom"

interface StatesProps {
    states: any[]
    provider: string
  }
  

const States = ({ provider }: StatesProps) => {
  const navigate = useNavigate()
  // const sitename = window.location.hostname
  // const filter = sitename.includes('betlab.ca') ? 'LOCATION' : 'USLOCATION';
  //  const filter = 'LOCATION';
 // states =  states.filter((item: { slug: string }) => item.slug == 'ca')
  useEffect(() => {
    navigate(`/${provider}/ca`)
  },[provider])
  
    return (
      <></>
        // <div className="max-width-medium align-center">
        //     <div className="margin-bottom margin-large">
        //         <div className="text-align-center">
        //           <div className="margin-bottom margin-small">
        //             <h1 className="heading-style-h2">Where are you located ?</h1>
        //           </div>
        //         </div>
        //       </div>
        //       <div className="text-align-center">
        //       {states.map((state) => {
        //         return (
        //              <NavLink  to={`/${provider}/${state.slug}`} key={state.label} className="button w-button margin-xxsmall">
        //                 <div className="option">{state.label} </div>
        //              </NavLink>
        //          )
        //        })}
        //        <h6>{states.length == 0 ? "Here is the not any location available for this Brand Ambassador " : ""}</h6>
        //       </div>
        // </div>
    )
}
export default States