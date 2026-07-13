import { NavLink } from "react-router-dom"
import { Types as typesList } from "../../types"
import { useEffect } from "react"
interface StatesProps {
    provider: string
    state?: string
  }

const Types = ({ state, provider }: StatesProps) => {
    const tolink =
    provider === "playcan"
      ? `/${state}`
      : state
      ? `/${provider}/${state}`
      : `/${provider}`;

      useEffect(() => {
        if(state && state != 'ca'){
          const betlab = import.meta.env.VITE_BETLAB_URL ;
          window.location.href = `${betlab}${tolink}`
        }
          
      },[state])
    return (
        <div className="max-width-medium align-center">
            <div className="margin-bottom margin-large">
                <div className="text-align-center">
                  <div className="margin-bottom margin-small">
                    <h1 className="heading-style-h2">Choose an Option Below</h1>
                  </div>
                </div>
              </div>
              <div className="text-align-center">
              {typesList.map((type) => {
                if(type.slug == 'casino' && state == 'northcarolina') return <></>
                return (
                     <NavLink  to={`${tolink}/${type.slug}`} key={type.slug} className="button w-button margin-xxsmall">
                        <div className="option">{type.label} </div>
                     </NavLink>
                )
               })}
              </div>
        </div>
    )
}
export default Types