import "./SignUp.css";
import { useState } from "react";
import InputObraznic from "./input/input.jsx";
import nameImage from "../../assets/fullnameicon.png";
import phoneImage from "../../assets/phone.png";
export default function SignUpPage() {

const [remembername, setRemembername] = useState();
const [rememberphone, setRememberphone] = useState();

  return (
    <div className="signup-container">
      <div className="title-wrapper">
       <p>Pregatit sa devii influencer IT?</p>

      </div>
        <div className="inputs-wrapper">
            <InputObraznic text={'full name'} image={nameImage} setThing={setRemembername} />
            <InputObraznic text={'Telephone'} image={phoneImage} setThing={setRememberphone} />
            </div>
            <div className="button-wrapper">
                <button
                    onClick={() => {
                        console.log(remembername, ">>>>>", rememberphone);
                    }}
                    >
                    Sign Up

                </button>
            </div>
    </div>
  )
}