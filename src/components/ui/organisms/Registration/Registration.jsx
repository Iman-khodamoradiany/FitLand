import { useEffect, useState } from "react";
import Button from "../../atoms/Button/Button";
import Icon from "../../atoms/Icon/Icon";
import P from "../../atoms/Text/P";
import RegistrationForm from "../../molecules/RegistrationForm/RegistrationForm";
import UserApi from "../../../../services/Login";
import { useAthu } from "../../../../context/AuthProvider";

function Registration({ setStep, setDate, Data }) {
    useEffect(() => {
        console.log(Data)
    }, [Data])

    return (
        <div className="border w-7/12 flex justify-between items-end flex-col py-6 px-8 gap-4 bg-white z-50 mt-10 rounded-xl">
            <div>
                <P className={'text-[28px]'}>ثبت نام</P>
            </div>
            <div className="w-full">
                <RegistrationForm setDate={setDate} Data={Data} />
            </div>
            <div className="flex justify-start items-center">
                <Button onClick={() => setStep(2)} className={"flex justify-end items-center gap-2 text-[1.3vw] text-[#404040]"}>
                    <P>صفحه قبلی</P>
                    <Icon Icons={'BackArrow'} />
                </Button>
            </div>
        </div>
    )
}

export default Registration;