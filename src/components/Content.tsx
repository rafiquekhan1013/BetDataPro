import { Bars } from "react-loader-spinner"
import { useCanParams } from "../hooks/useCanParams"
import List from "../pages/list/List"
import States from "../pages/states/States"
import Types from "../pages/types/Types"
import { useGetProviderSingleQuery } from "../services/provider.service"
import { Layout } from "./layout"
import { useAuth } from "../hooks/useAuth"
import PopupModal from "./PopupModal"

export const Content = () => {
  const { isAuthenticated } = useAuth()
  const { provider, type, state, isSuccess ,referralCode } = useCanParams()
  return (
        <Layout>
           {!isAuthenticated && isSuccess && provider != 'jackssuperbowl' && <PopupModal code={referralCode} /> }
            {isSuccess ? (
             <Switcher provider={provider} state={state} type={type} />
             ) : (<></>) }
        </Layout>
    )
 }

interface SwitcherProps {
    type?: string
    state?: string
    provider: string
  }
  
  export const Switcher = ({ provider, type, state }: SwitcherProps) => {
    const { data, isSuccess } = useGetProviderSingleQuery({
      slug: provider,
      type,
      state,
    })
    if (isSuccess) {
      switch (true) {
        case data.CanStates.length > 0 && !state:
          return (
            <>
              <States provider={provider} states={data.CanStates} />
            </>
          )
        case data.hasTypes && !type:
          return (
            <>
              <Types provider={provider} state={state} />
            </>
          )
        default:
          return (
            <>
              <List state={state} type={type} cans={data.cans} />
            </>
          )
      }
    }
    return (
      <>
        <Bars
          height="50"
          width="50"
          color="#3375ed"
          ariaLabel="bars-loading"
          wrapperStyle={{
            textAlign: "center",
            display: "block",
            margin: "auto",
          }}
          wrapperClass=""
          visible={true}
        />
      </>
    )
  }