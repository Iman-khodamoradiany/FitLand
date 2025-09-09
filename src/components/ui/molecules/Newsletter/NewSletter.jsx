import { useState } from "react"
import Button from "../../atoms/Button/Button"
import Icon from "../../atoms/Icon/Icon"
import Input from "../../atoms/Input/Input"
import P from "../../atoms/Text/P"

function NewSletter() {
    const [Values , setValues] = useState('');
    return (
        <div className="flex justify-end items-end flex-col gap-1 w-full">
            <P>خبرنامه فیت‌لند</P>
            <div className="flex relative justify-center items-center h-[45px] w-full" dir="rtl">
                <div className={`absolute right-2 ${Values !== '' ? 'hidden' : 'block'}`}>
                    <Icon Icons={'Email'} />
                </div>
                <Input onChange={(e) => setValues(e.target.value)} placeholder={` ایمیل خود را وارد کنید...`} className={'Email absolute h-full w-full bg-transparent border placeholder:text-[#868686] rounded-[9px] px-6'} />
                <Button className={'absolute text-[1vw] left-3 py-1 px-3 rounded-md bg-[#FA541C] hover:bg-[#7c290d] duration-300'}>ارسال</Button>
            </div>
        </div>

    )
}

export default NewSletter