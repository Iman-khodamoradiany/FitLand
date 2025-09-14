import { useFormik } from "formik"
import Button from "../../atoms/Button/Button"
import Input from "../../atoms/Input/Input"
import P from "../../atoms/Text/P"
import { useEffect, useState } from "react"
import UserApi from "../../../../services/Login"
import './EditeUser.css'
import * as Yup from 'yup';
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function EditUser({ setEdite }) {
    const [infoUser, setInfoUser] = useState(null)
    const [Loding, setLoding] = useState(false);
    const notify = () => {
        toast.success("تغییرات انجام شد");
    };
    useEffect(() => {
        const GetInfoUser = async () => {
            const response = await UserApi.get('/LoginUser')
            const user = response.data.find(
                item => item.token === JSON.parse(localStorage.getItem('site')).token
            )
            setInfoUser(user)
        }
        GetInfoUser()
    }, [])

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: {
            Name: infoUser?.UserName || "",
            PhoneNumber: infoUser?.phoneNumber || "",
            Email: infoUser?.email || ""
        },
        validationSchema: Yup.object({
            Name: Yup.string()
                .required('لطفا نام خود را وارد کنید'),
            PhoneNumber: Yup.string()
                .min(11, 'لطفا شماره موبایل را به صورت صحیح وارد کنید')
                .required('Required'),
            Email: Yup.string().email('لطفا ایمیل خود را به صورت صحیح وارد نماید').required('لطفا ایمیل خود را واردکنید'),
        }),
        onSubmit: async (values) => {
            setLoding(true)
            try {
                await UserApi.put(`/LoginUser/${infoUser.id}`, {
                    email: values.Email,
                    phoneNumber: values.PhoneNumber,
                    UserName: values.Name
                });
                notify();
                setTimeout(() => {
                    setEdite(false)
                }, 3000);
            } catch (error) {
                console.log(error);
            } finally {
                setLoding(false)
            }
        }
    })

    return (
        <div className="w-full flex justify-start items-start flex-col gap-5">
            <div className={`fixed z-50 w-full h-full bg-[#0707079d] top-0 left-0 ${!infoUser || Loding ? 'block' : 'hidden'}`}>
                <div className="fixed top-1/2 left-1/2 translate-x-[-50%] translate-y-[-50%] w-[100px] h-[100px] bg-white rounded-xl flex justify-center items-center">
                    <div className="loader"></div>
                </div>
            </div>
            <div dir="rtl" className="w-full px-5">
                <P className="list-item text-[2vw] text-[#404040]">حساب کاربری</P>
            </div>
            <form
                dir="rtl"
                onSubmit={formik.handleSubmit}
                className="grid grid-cols-1 w-full justify-center py-8 px-8 rounded-xl gap-8 border"
            >

                <div className="flex justify-between items-center gap-2">
                    <div className="flex w-1/2 h-[40px] justify-start items-start flex-col relative">
                        <Input
                            name="Name"
                            onChange={formik.handleChange}
                            value={formik.values.Name}
                            className="w-full peer rounded-md outline-none px-4 text-[1vw] h-full bg-transparent border"
                        />
                        <label className="absolute peer-focus:text-[#194165] right-4 text-[0.8vw] top-[-8px] bg-white px-2">
                            نام و نام خانوادگی
                        </label>
                    </div>
                    <div className="flex w-1/2 h-[40px] justify-start items-start flex-col relative">
                        <Input
                            name="PhoneNumber"
                            onChange={formik.handleChange}
                            value={formik.values.PhoneNumber}
                            className="w-full peer focus:border-[#194165] px-4 text-[1vw] rounded-md outline-none h-full bg-transparent border"
                        />
                        <label className="absolute peer-focus:text-[#194165] right-4 text-[0.8vw] top-[-8px] bg-white px-2">
                            شماره تماس
                        </label>
                    </div>
                </div>
                <div className="flex justify-between items-center gap-2">
                    <div className="flex w-1/2 h-[40px] justify-start items-start flex-col relative">
                        <Input
                            name="Email"
                            onChange={formik.handleChange}
                            value={formik.values.Email}
                            className="w-full peer focus:border-[#194165] px-4 text-[1vw] rounded-md outline-none h-full bg-transparent border"
                        />
                        <label className="absolute peer-focus:text-[#194165] right-4 text-[0.8vw] top-[-8px] bg-white px-2">
                            ایمیل
                        </label>
                    </div>
                    <div className="w-1/2 h-[35px]">
                        <Button
                            type="submit"
                            className="w-full h-full rounded-md text-white bg-[#FA541C]"
                        >
                            ثبت
                        </Button>
                    </div>
                </div>
                <button type="button" onClick={() => notify()}>test</button>
                <ToastContainer position="bottom-right" autoClose={2000} />

            </form>
        </div>
    )
}

export default EditUser
