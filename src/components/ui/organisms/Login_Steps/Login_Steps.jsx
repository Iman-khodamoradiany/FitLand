import { useState } from "react";
import FormLogin from "../../molecules/FormLogin/FormLogin";
import Confirm_Code from "../Confirm_Code/Confirm_Code";
import Registration from "../Registration/Registration";

function Login_Steps({ setStep, Step }) {
    const [formDate, setFormDate] = useState({
        id: '',
        email: '',
        phoneNumber: null,
        loginCode: null,
        UserName: '',
        role: 'user',
        token: ''
    })
    switch (Step) {
        case 1:
            return <FormLogin setStep={setStep} Data={formDate} setDate={setFormDate} />
        case 2:
            return <Confirm_Code setStep={setStep} Data={formDate} setDate={setFormDate} />
        case 3:
            return <Registration setStep={setStep} Data={formDate} setDate={setFormDate} />
    }
}

export default Login_Steps