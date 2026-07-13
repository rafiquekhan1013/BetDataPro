import { Suspense, lazy } from "react"
import type { RouteObject } from "react-router"
import GuestGuard from "./components/GuestGuard"
import AuthGuard from "./components/AuthGuard"
import { Bars } from "react-loader-spinner"
import { Content } from "./components/Content"

const Loadable = (Component: any) => (props: JSX.IntrinsicAttributes) =>
  (
    <Suspense fallback={<><Bars
      height="50"
      width="50"
      color="#3375ed"
      ariaLabel="bars-loading"
      wrapperStyle={{
        position: 'absolute',
        top: '50%',
        left:'50%',
        width: '30em',
        height: '18em',
        transform: 'translate(0, -50%)',
       
      }}
      wrapperClass=""
      visible={true}
    /></>}>
      <Component {...props} />
    </Suspense>
  )

  const Home = Loadable(lazy(() => import("./pages/home/Home")))
  const Login = Loadable(lazy(() => import("./pages/login/Login")))
  const ForgotPassword = Loadable(lazy(() => import("./pages/login/ForgotPassword")))
  const ResetPassword = Loadable(lazy(() => import("./pages/login/ResetPassword")))
  const Signup = Loadable(lazy(() => import("./pages/signup/Signup")))
  const Account = Loadable(lazy(() => import("./pages/account/Account")))
  const Survey = Loadable(lazy(() => import("./pages/survey/Survey")))
  // const IGamingOperators = Loadable(lazy(() => import("./pages/operators/IgamingOperators")))
  const InternalPortal = Loadable(lazy(() => import("./pages/internalPortal/InternalPortal")))
  const Terms = Loadable(lazy(() => import("./pages/terms/Terms")))
  const Responsible = Loadable(lazy(() => import("./pages/responsibleGaming/Responsible")))
  const routes: RouteObject[] = [
    {
      path: "/",
      element: (
         <Home/>
      ),
    },
    
    {
      path: "/:first?/:second?/:third?",
      element: <Content />,
    },
    {
      path: "/terms",
      element: (
         <Terms/>
      ),
    },
    {
        path: "/login",
        element: (
          <GuestGuard>
           <Login/>
          </GuestGuard>
        ),
    },
    {
        path: "/sign-up",
        element: (
          <GuestGuard>
           <Signup/>
          </GuestGuard>
        ),
    },
    {
      path: "/forgot-password",
      element: (
        <GuestGuard>
         <ForgotPassword/>
        </GuestGuard>
      ),
    },
    {
      path: "/reset-password/:token",
      element: (
        <GuestGuard>
         <ResetPassword/>
        </GuestGuard>
      ),
    },
    {
      path: "/account",
      element: (
        <AuthGuard>
         <Account/>
        </AuthGuard>
      ),
    },
    {
      path: "/survey",
      element: (
         <Survey/>
      ),
    },
    {
      path: "/survey/:id",
      element: (
         <Survey/>
      ),
    },
    // {
    //   path: "/igaming-operators",
    //   element: (
    //     <AuthGuard>
    //      <IGamingOperators/>
    //     </AuthGuard>
    //   ),
    // },
    {
      path: "/studies",
      element: (
         <InternalPortal/>
      ),
    },
    {
      path: "/responsible-gambilng",
      element: (
         <Responsible/>
      ),
    },
    
  ]
  
  export default routes