import routes from "./routes"
import './App.css'
import { useRoutes, useSearchParams } from 'react-router-dom'
import { useAuth } from "./hooks/useAuth";

function App() {
  const { isAuthenticated } = useAuth()
  const [searchParams] = useSearchParams();
  const accessToken = searchParams.get('refer');
  const baSlug = searchParams.get('ba');
  if(!isAuthenticated){
    if(accessToken){
      localStorage.setItem("accessToken", accessToken)
    }
    if(baSlug){
      localStorage.setItem("baSlug", baSlug)
    }
  }
  
  const content = useRoutes(routes)
  return <div className="page-wrapper">{content}</div>
}

export default App
