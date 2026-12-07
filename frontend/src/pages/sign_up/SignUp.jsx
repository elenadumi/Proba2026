import "./SignUp.css";
import { useState } from "react";
import InputObraznic from "./input/input.jsx";
import nameImage from "../../assets/fullnameicon.png";
import phoneImage from "../../assets/phone.png";
import emailImage from "../../assets/email.png";
import passwordImage from "../../assets/password.png";
import confirmPasswordImage from "../../assets/passwordd.png";
export default function SignUpPage() {

const [remembername, setRemembername] = useState();
const [rememberphone, setRememberphone] = useState();
const [rememberemail, setRememberemail] = useState();
const [rememberpassword, setRememberpassword] = useState();
const [rememberconfirm, setRememberconfirm] = useState();

  return (
    <div className="signup-container">
      <div className="title-wrapper">
       <p>Pregatit sa devii influencer IT?</p>

      </div>
        <div className="inputs-wrapper">
            <InputObraznic text={'full name'} image={nameImage} setThing={setRemembername} />
            <InputObraznic text={'Telephone'} image={phoneImage} setThing={setRememberphone} />
            <InputObraznic text={'Email'} image={emailImage} setThing={setRememberemail} />
            <InputObraznic text={'Password'} image={passwordImage} setThing={setRememberpassword} />
            <InputObraznic text={'Confirm Password'} image={confirmPasswordImage} setThing={setRememberconfirm} />
            </div>
            <div className="button-wrapper">
                <button
                    onClick={() => {
                        if (rememberpassword !== rememberconfirm) {
    alert("Parolele nu coincid");
    return;
  }
                        console.log(remembername, ">>>>>", rememberphone, rememberemail, rememberpassword);
                    }}
                    >
                    Sign Up

                </button>
            </div>
    </div>
  )
}