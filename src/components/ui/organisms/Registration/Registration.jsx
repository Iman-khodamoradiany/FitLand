import Button from "../../atoms/Button/Button";
import Icon from "../../atoms/Icon/Icon";
import P from "../../atoms/Text/P";
import RegistrationForm from "../../molecules/RegistrationForm/RegistrationForm";

function Registration({setStep}) {
    return (
        <div className="border w-7/12 flex justify-between items-end flex-col py-6 px-8 gap-4 bg-white z-50 mt-10 rounded-xl">
            <div>
                <P className={'text-[28px]'}>ثبت نام</P>
            </div>
            <div className="w-full">
                <RegistrationForm />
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