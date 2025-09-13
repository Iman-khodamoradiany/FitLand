import { useRef, useState } from "react"
import { OtpInput } from "reactjs-otp-input";
import './Code_Validation.css'
function Code_Validation({ setDate, Data }) {
    const [otp, setOtp] = useState('')

    const handleChange = (otp) => {
        setOtp(otp)
        setDate({
            ...Data,
            loginCode: otp
        })
    }

    return <OtpInput
        value={otp}
        onChange={handleChange}
        numInputs={5}
        className=" flex justify-center items-center parent"
    />
        ;
}

export default Code_Validation