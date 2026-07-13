import { useState, useEffect } from "react"
import { useParams } from "react-router-dom"
import { useGetProvidersListQuery } from "../services/provider.service"

export const useCanParams = () => {
    let { first, second, third } = useParams()
  
    const [provider, setProvider] = useState<string>("")
    const [state, setState] = useState<string | undefined>("")
    const [type, setType] = useState<string | undefined>("")
    const [referralCode, setReferralCode] = useState<string | undefined>("")
  
    first = first ? first.toLocaleLowerCase() : undefined
    second = second ? second.toLocaleLowerCase() : undefined
    third = third ? third.toLocaleLowerCase() : undefined

    const { data: providers, isSuccess } = useGetProvidersListQuery({slug:first})
  
    useEffect(() => {
      if (isSuccess) {
        const provider = providers?.data?.find((p: any) => p.slug === first)
        if (provider) {
          setProvider(provider.slug)
          setReferralCode(provider.baReferralCode)
          setState(second || undefined)
          setType(third || undefined)
        } else {
          setProvider("playcan")
          setReferralCode('playcan01')
          setState(first || undefined)
          setType(second || undefined)
        }
      }
    })
  
    return { provider, state, type, isSuccess, first, second, third ,referralCode}
  }
  