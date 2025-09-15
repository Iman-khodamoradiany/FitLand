import { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import Button from "../../atoms/Button/Button";
import Input from "../../atoms/Input/Input";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import UserApi from "../../../../services/Login";
import Lodings from "../Loding/Loding";

function ModucEditeUser({ userId, setModalEdite }) {
    const [loading, setLoading] = useState(false);
    const [userData, setUserData] = useState(null);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                setLoading(true);
                const res = await UserApi.get("/LoginUser");
                const currentUser = res.data.find((item) => item.id == userId);
                setUserData(currentUser);
                console.log(userData)
            } catch (err) {
                toast.error("خطا در دریافت اطلاعات کاربر");
                console.log(err)
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, [userId]);

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: {
            UserName: userData?.UserName || "",
            phoneNumber: userData?.phoneNumber || "",
            email: userData?.email || "",
            role: userData?.role || "",
        },
        validationSchema: Yup.object({
            UserName: Yup.string().required("نام و نام خانوادگی الزامی است"),
            phoneNumber: Yup.number()
                .min(11, "شماره موبایل نامعتبر است")
                .required("شماره موبایل الزامی است"),
            email: Yup.string().email("ایمیل نامعتبر است").required("ایمیل الزامی است"),
            role: Yup.string().required("نقش الزامی است"),
        }),
        onSubmit: async (values) => {
            try {
                setLoading(true);
                UserApi.put(`/LoginUser/${userId}`, values);
                toast.success("اطلاعات با موفقیت بروزرسانی شد");
                setTimeout(() => {
                    setModalEdite(false)
                }, 6000);
            } catch (error) {
                toast.error("خطا در بروزرسانی کاربر");
            } finally {
                setLoading(false);
            }
        },
    });
    return (
        <div className="fixed flex justify-center items-center top-1/2 left-1/2 translate-x-[-50%] translate-y-[-50%] w-full h-full bg-[#0707079d]">
            <form
                dir="rtl"
                onSubmit={formik.handleSubmit}
                className="bg-white w-full max-w-lg flex justify-center items-center flex-col h-auto px-6 py-8 gap-6 rounded-xl"
            >
                {loading ? <Lodings /> : null}
                <h2 className="text-xl font-semibold mb-4">ویرایش کاربر</h2>
                <div className="flex flex-col gap-4 w-full">
                    <div className="flex flex-col relative">
                        <Input
                            name="phoneNumber" 
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.phoneNumber} 
                            className={`w-full px-4 text-[1vw] rounded-xl h-10 border outline-none peer focus:border-[#194165] ${formik.touched.phoneNumber && formik.errors.phoneNumber ? "border-red-500" : ""
                                }`}
                        />
                        <label className="absolute peer-focus:text-[#194165] top-[-10px] bg-white px-2 right-3 text-sm text-[#404040]">
                            شماره موبایل
                        </label>
                        {formik.touched.phoneNumber && formik.errors.phoneNumber && (
                            <div className="text-red-500 text-sm">{formik.errors.phoneNumber}</div>
                        )}
                    </div>

                    <div className="flex flex-col relative">
                        <Input
                            name="UserName"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.UserName}
                            className={`w-full px-4 text-[1vw] rounded-xl h-10 border outline-none peer focus:border-[#194165]`}
                        />
                        <label className="absolute peer-focus:text-[#194165] top-[-10px] bg-white px-2 right-3 text-sm text-[#404040]">نام و نام خانوادگی</label>
                    </div>
                    <div className="flex flex-col relative">
                        <Input
                            name="role"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.role}
                            className={`w-full px-4 text-[1vw] rounded-xl h-10 border outline-none peer focus:border-[#194165]`}
                        />
                        <label className="absolute peer-focus:text-[#194165] top-[-10px] bg-white px-2 right-3 text-sm text-[#404040]">نقش</label>
                    </div>
                    <div className="flex flex-col relative">
                        <Input
                            name="email"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.email}
                            className={`w-full px-4 text-[1vw] rounded-xl h-10 border outline-none peer focus:border-[#194165]`}
                        />
                        <label className="absolute peer-focus:text-[#194165] top-[-10px] bg-white px-2 right-3 text-sm text-[#404040]">ایمیل</label>
                    </div>
                </div>
                <div className="w-full mt-6">
                    <Button type="submit" disabled={loading} className="w-full py-2 bg-[#FA541C] text-white rounded-md">ثبت</Button>
                </div>
                <ToastContainer />
            </form>
        </div>
    );
}

export default ModucEditeUser;
