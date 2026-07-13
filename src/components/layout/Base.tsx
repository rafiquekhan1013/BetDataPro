import { Header } from "../header/Header"
import { Footer } from "../footer/Footer"
import { useLocation } from "react-router-dom"
import { useEffect, useState } from "react"
interface BaseProps extends React.PropsWithChildren {}

export const Layout = ({ children }: BaseProps) => {
  const location = useLocation()
  const path = location.pathname
  const [showHeader ,setShowHeader] = useState(true)
  useEffect(() => {
     if(path === '/sign-up' || path === '/login' || path === '/forgot-password' || path.includes('/reset-password')) setShowHeader(false)
  },[path])

  return (
    <>
      {showHeader && <Header /> }
      <main className="main-wrapper">{children}</main>
      <Footer />
    </>
  )
}