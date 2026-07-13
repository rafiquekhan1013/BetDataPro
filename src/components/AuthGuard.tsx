import type { FC, ReactNode } from "react"
import { useAuth } from "../hooks/useAuth"
import { useState } from "react"
import { Navigate, useLocation } from "react-router-dom"

interface AuthGuardProps {
  children: ReactNode
}

const AuthGuard: FC<AuthGuardProps> = (props) => {
  const { children } = props
  const location = useLocation()
  const { isAuthenticated } = useAuth()
  const [requestedLocation, setRequestedLocation] = useState<string | null>()
  if (!isAuthenticated) {
    if (location.pathname !== requestedLocation) {
      setRequestedLocation(location.pathname)
    }
    return <Navigate to="/sign-up" /> 
  }

  if (requestedLocation && location.pathname !== requestedLocation) {
    setRequestedLocation(null)
    return <Navigate to={requestedLocation} />
  }

  return <>{children}</>
}
export default AuthGuard
