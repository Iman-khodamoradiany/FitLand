import { Link, Navigate, useNavigate } from "react-router-dom"
import Button from "../../atoms/Button/Button"
import Input from "../../atoms/Input/Input"
import P from "../../atoms/Text/P"
import { useFormik } from "formik"
import * as Yup from 'yup';
import { useEffect, useState } from "react"
import UserApi from "../../../../services/Login"
import { useAthu } from "../../../../context/AuthProvider"
import { CheckCheck } from "lucide-react"

function RegistrationForm({ setDate, Data }) {
    const [checked, setCheked] = useState(true);
    const [AllUser, setAllUser] = useState();
    const Auth = useAthu();

    useEffect(() => {
        const GetAllUser = async () => {
            const respose = UserApi.get('/LoginUser')
            setAllUser((await respose).data)
        }
        GetAllUser();
    }, [])

    const HandelCheked = () => {
        setCheked(!checked)
    }


    const formik = useFormik({
        initialValues: {
            UserName: '',
            PhoneNumber: Data.phoneNumber,
            Email: ''
        },
        validationSchema: Yup.object({
            UserName: Yup.string()
                .required("لصفا نام خود را وارد کنید"),
            PhoneNumber: Yup.number()
                .typeError("لطفا شماره خود را با فرمت درست وارد کنید")
                .required("لطفا شماره خود را وارد کنید"),
            Email: Yup.string()
                .email("لطفا ایمیل خود را به صورت صحیح وارد کنید")
        }),
        onSubmit: values => {
            alert(JSON.stringify(values, null, 2))
            console.log(Data)
            const newUser = {
                ...Data,
                id: AllUser?.length || 0,
                email: values.Email,
                phoneNumber: values.PhoneNumber,
                UserName: values.UserName,
                role: "user",
                token: `token-jwt${AllUser.length}`,
            };
            setDate(newUser);
            Auth.SignUp(newUser);
        }
    })
    const CheckeFild = () => {
        if (formik.values.UserName && formik.values.PhoneNumber && checked == false) {
            return false
        } else {
            return true
        }
    }

    return (
        <form onSubmit={formik.handleSubmit} className="w-full flex justify-start items-start flex-col gap-4 ">
            <div className="flex justify-end items-end flex-col w-full gap-2">
                <label className="text-[1vw] text-[#868686]">نام و نام خانوادگی *</label>
                <Input
                    className={`w-full ${formik.errors.UserName ? 'border-[#8A1513] bg-[#ffe6e6] text-[#8A1513] placeholder:text-[#8A1513]' : 'border-[#257028] text-[#257028]'}  border border-[#ADADAD] outline-none h-[45px] text-right rounded-[8px] px-3 placeholder:text-[0.8vw]`}
                    placeholder={"نام خود را به فارسی وارد کنید"}
                    name={"UserName"}
                    onChange={formik.handleChange}
                    value={formik.values.UserName} />
            </div>
            <div className="flex justify-end items-end flex-col w-full gap-2">
                <label className="text-[1vw] text-[#868686]">شماره تلفن همراه *</label>
                <Input
                    className={`w-full ${formik.errors.PhoneNumber ? 'border-[#8A1513] bg-[#ffe6e6] text-[#8A1513] placeholder:text-[#8A1513]' : 'border-[#257028] text-[#257028]'} border border-[#ADADAD]  outline-none h-[45px] text-right rounded-[8px] px-3 placeholder:text-[0.8vw]`}
                    placeholder={"09*********"}
                    name={"PhoneNumber"}
                    onChange={formik.handleChange}
                    value={formik.values.PhoneNumber} />
            </div>
            <div className="flex justify-end items-end flex-col w-full gap-2">
                <label className="text-[1vw] text-[#868686]">ایمیل (اختیاری)</label>
                <Input
                    className={`w-full ${formik.errors.Email ? 'border-[#8A1513] bg-[#ffe6e6] text-[#8A1513] placeholder:text-[#8A1513]' : 'border-[#257028] text-[#257028]'} border h-[45px] text-right rounded-[8px] px-3 placeholder:text-[0.8vw]`}
                    name={"Email"}
                    onChange={formik.handleChange}
                    value={formik.values.Email} />
            </div>
            <div className="flex justify-start items-center flex-col w-full">
                <Button
                    disabled={CheckeFild()}
                    className={`w-full ${CheckeFild() ? 'bg-[#c23f14]' : "bg-[#FA541C]"}  py-3 rounded-xl text-[1.2vw] text-white`}
                    type={'submit'}>تایید</Button>
            </div>
            <div className="flex justify-end items-center gap-2 w-full">
                <P className={"text-[#404040]"}>.<Link className="text-[#2F5F8A]">قوانین و مقررات </Link>را خوانده و قبول دارم</P>
                <Input type={"checkbox"} onChange={HandelCheked} />
            </div>
        </form>
    )
}

export default RegistrationForm