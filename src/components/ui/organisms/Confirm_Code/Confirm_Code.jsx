import Button from "../../atoms/Button/Button";
import Icon from "../../atoms/Icon/Icon";
import PersianNumber from "../../atoms/PersianNumber/PersianNumber";
import P from "../../atoms/Text/P";
import Code_Validation from "../../molecules/Code_Validation/Code_Validation";
import './Confirm_Code.css'
function Confirm_Code({ setStep }) {
    return (
        <div className="border w-7/12 flex justify-between items-end flex-col py-5 px-5 mt-20 rounded-md ParentPackeg gap-7">
            <div>
                <P className={'text-[1.6vw]'}>کد تایید را وارد کنید</P>
            </div>
            <div className=" flex justify-center items-center w-2/4 mx-auto">
                <Code_Validation />
            </div>
            <div className="w-full flex justify-between items-center">
                <div className="flex justify-center items-center gap-2">
                    <P className={"text-[#CBCBCB]"}><PersianNumber Number={'00'} />:<PersianNumber Number={'00'} /></P>
                    <Button className={'text-[1vw] text-[#FA541C]'}>ارسال دوباره</Button>
                </div>
                <div>
                    <P className={'text-[0.9vw] text-[#CBCBCB]'}>کد برای شما ارسال شد</P>
                </div>
            </div>
            <div className="w-full flex justify-center items-center">
                <Button onClick={() => setStep(3)} className={"w-full bg-[#FA541C] py-3 text-[1vw] rounded-xl text-white"}>ثبت</Button>
            </div>
            <div className="flex justify-end items-center gap-2">
                <Button onClick={() => setStep(1)} className={"z-20"}>صفحه قبلی</Button>
                <Icon Icons={'BackArrow'} />
            </div>
        </div>
    )
}

export default Confirm_Code;