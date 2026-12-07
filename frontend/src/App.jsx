import { useState } from 'react'
import './App.css'
import SignUpPage from './pages/sign_up/SignUp.jsx'
import LoginPage from './pages/login/Login.jsx'
import Header from './components/Header.jsx'
import turtleImage from './assets/turtle.png'
import selfieImage from './assets/selfie.png'
import groupImage from './assets/group.png'
function App() {
  const [page, setPage] = useState("login")

  return (
    <div className="container">
      <Header page={page} setPage={setPage} />
      <img src={turtleImage} className="turtle" />
      {page === "login" ? <LoginPage setPage={setPage} /> : <SignUpPage />}
      <img src={selfieImage} className="selfie" />
      <img src={groupImage} className="group" />
    </div>
  )
}

export default App