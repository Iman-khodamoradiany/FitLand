import { Await } from "react-router-dom";
import { useAthu } from "../../../../context/AuthProvider";
import UserApi from "../../../../services/Login";
import Button from "../../atoms/Button/Button"
import Icon from "../../atoms/Icon/Icon";
import Input from "../../atoms/Input/Input"
import P from "../../atoms/Text/P"
import { useFormik } from "formik"
import * as Yup from 'yup';

function FormLogin({ setStep, setDate, Data }) {
    console.log(Data)
    const auth = useAthu();
    const formik = useFormik({
        initialValues: {
            Email: '',
        },
        validationSchema: Yup.object({
            Email: Yup.string()
                .required('لطفا شماره همراه خود را به صورت صحیح وارد نمایید')
        }),
        onSubmit: (values) => {
            alert(JSON.stringify(values, null, 2))
            const Email = values.Email

            if (/^\d+$/.test(values.Email)) {
                setDate({
                    ...Data,
                    phoneNumber: Number(values.Email)
                })
            } else {
                setDate({
                    ...Data,
                    email: values.Email
                })
            }
            setStep(2)
        }
    })


    return (
        <form
            onSubmit={formik.handleSubmit}
            className="flex justify-start items-end flex-col border w-7/12 py-5 px-8 rounded-xl gap-8 mt-20"
        >
            <div>
                <P className={'text-[1.5vw]'}>ورود | ثبت‌نام</P>
            </div>
            <div className="text-[0.8vw] w-full flex justify-center items-start gap-3 flex-col" dir="rtl">
                <P className={'text-[#606060]'}>لطفا شماره موبایل یا ایمیل خود را وارد کنید</P>
                <div className="flex justify-center items-center relative w-full">
                    <Input
                        onChange={formik.handleChange}
                        className={`z-40 w-full border py-4 rounded-xl px-3 ${formik.errors.Email ? 'bg-[#FFEBE9]' : 'bg-white'}`}
                        placeholder={'*********09 یا Example@gmail.com'}
                        id="Email"
                        name="Email"
                        value={formik.values.Email}
                    />
                    {formik.values.Email &&
                        <Button type={'button'} className={'absolute z-40 left-2 '} onClick={() => formik.setFieldValue("Email", "")}>
                            <Icon Icons={'Close'} />
                        </Button>
                    }
                </div>
                <P className={'text-red-600'}>{formik.errors.Email && formik.errors.Email}</P>
            </div>
            <div className="w-full flex justify-center items-center bg-[#FA541C] rounded-xl">
                <Button
                    type="submit"
                    className={'py-4 rounded-xl text-[1.2vw] text-white'}
                >
                    ادامه
                </Button>
            </div>
        </form>
    )
}

export default FormLogin
