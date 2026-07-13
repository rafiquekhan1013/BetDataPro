import { CansList } from "../../components/cans/CansList"

interface ListProps {
    provider?: string
    state?: string
    type?: string
    cans: any[]
  }

const List = ({state, type, cans }: ListProps) => {
    return (
    <>
     <section className="section_portfolio6">
      <div className="padding-global mobile">
      <div className="container-medium">
       <div className="padding-section-medium">
       <div className="margin-bottom margin-medium">
            <div className="text-align-center">
                <div className="max-width-large align-center">
                {/* <div className="margin-bottom margin-xsmall">
                    <div className="text-weight-semibold">FEATURED</div>
                </div> */}
                <div className="margin-bottom margin-small">
                    <h2>Join The Betdata Pro Study!</h2>
                    <p className="text-size-medium">Choose A Site Below To Get Started</p>
                </div>
                {/* <p className="text-size-medium">Explore our curated selection of top iGaming operators</p> */}
                </div>
            </div>
        </div>
        <CansList type={type} state={state} cans={cans} />{" "}
       </div>
       
      </div>
      <div className="disclaimer">
          <p>
            <span>Affiliate Disclosure:</span> Betdata Pro may receive advertising
            commissions for visits to a sportsbook or casino betting site.
          </p>
          <p>19+ Gambling can be addictive, please play responsibly.</p>
        </div>
      </div>
     </section>
      
    </>
    )
}

export default List