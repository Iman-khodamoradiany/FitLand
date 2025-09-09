import Button from "../../atoms/Button/Button"
import Input from "../../atoms/Input/Input"
import P from "../../atoms/Text/P"

function FormLogin() {
    return (
        <div className="flex justify-start items-end flex-col border w-7/12 py-5 px-8 rounded-xl gap-8 mt-20">
            <div>
                <P className={'text-[1.5vw]'}>ورود | ثبت‌نام</P>
            </div>
            <div className="text-[0.8vw] w-full flex justify-center items-start gap-3 flex-col" dir="rtl">
                <P className={'text-[#606060]'}>لطفا شماره موبایل یا ایمیل خود را وارد کنید</P>
                <Input className={' z-40 w-full border py-4 rounded-xl px-3'} placeholder={'*********09 یا Example@gmail.com'} />
            </div>
            <div className="w-full flex justify-center items-center bg-[#FA541C] rounded-xl">
                <Button className={'py-4 rounded-xl text-[1.2vw] text-white'}>ادامه</Button>
            </div>
        </div>
    )
}
export default FormLogin