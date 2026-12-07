import './App.css'
import SignUpPage from './pages/sign_up/SignUp.jsx'
import Header from './components/Header.jsx'
import turtleImage from './assets/turtle.png'
import selfieImage from './assets/selfie.png'
import groupImage from './assets/group.png'
function App() {
  return (
    <div className="container">
      <Header />
      <img src={turtleImage} className="turtle" />
      <SignUpPage />
      <img src={selfieImage} className="selfie" />
      <img src={groupImage} className="group" />
    </div>
  )
}

export default App