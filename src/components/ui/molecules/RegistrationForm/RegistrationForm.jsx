import { Link } from "react-router-dom"
import Button from "../../atoms/Button/Button"
import Input from "../../atoms/Input/Input"
import P from "../../atoms/Text/P"

function RegistrationForm() {
    return (
        <form action="" className="w-full flex justify-start items-start flex-col gap-4">
            <div className="flex justify-end items-end flex-col w-full gap-2">
                <label className="text-[1vw] text-[#868686]">نام و نام خانوادگی *</label>
                <Input className={"w-full border h-[45px] text-right rounded-[8px] px-3 placeholder:text-[0.8vw]"} placeholder={"نام خود را به فارسی وارد کنید"} />
            </div>
            <div className="flex justify-end items-end flex-col w-full gap-2">
                <label className="text-[1vw] text-[#868686]">شماره تلفن همراه *</label>
                <Input className={"w-full border h-[45px] text-right rounded-[8px] px-3 placeholder:text-[0.8vw]"} placeholder={"09*********"} />
            </div>
            <div className="flex justify-end items-end flex-col w-full gap-2">
                <label className="text-[1vw] text-[#868686]">ایمیل (اختیاری)</label>
                <Input className={"w-full border h-[45px] text-right rounded-[8px] px-3 placeholder:text-[0.8vw]"} />
            </div>
            <div className="flex justify-start items-center flex-col w-full">
                <Button className={'w-full bg-[#FA541C] py-3 rounded-xl text-[1.2vw] text-white'}>تایید</Button>
            </div>
            <div className="flex justify-end items-center gap-2 w-full">
                <P className={"text-[#404040]"}>.<Link className="text-[#2F5F8A]">قوانین و مقررات </Link>را خوانده و قبول دارم</P>
                <Input type={"checkbox"}/>
            </div>
        </form>
    )
}

export default RegistrationForm