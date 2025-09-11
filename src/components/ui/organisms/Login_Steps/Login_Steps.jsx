import { useState } from "react";
import FormLogin from "../../molecules/FormLogin/FormLogin";
import Confirm_Code from "../Confirm_Code/Confirm_Code";
import Registration from "../Registration/Registration";

function Login_Steps({ setStep  , Step}) {

    switch (Step) {
        case 1:
            return <FormLogin setStep={setStep} />
        case 2:
            return <Confirm_Code setStep={setStep} />
        case 3:
            return <Registration setStep={setStep} />
    }
}

export default Login_Steps