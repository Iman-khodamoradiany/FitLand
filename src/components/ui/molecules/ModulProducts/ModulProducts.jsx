import { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import Button from "../../atoms/Button/Button";
import Input from "../../atoms/Input/Input";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import UserApi from "../../../../services/Login";
import Lodings from "../Loding/Loding";

function ModulProductForm({ productId, setModal, item }) {
    const [loading, setLoading] = useState(false);
    const [productData, setProductData] = useState(null);

    useEffect(() => {
        if (productId) {
            const fetchProduct = async () => {
                try {
                    setLoading(true);
                    const res = await UserApi.get("/Product");
                    const current = res.data.find((item) => item.id == productId);
                    setProductData(current);
                } catch {
                    toast.error("خطا در دریافت اطلاعات محصول");
                } finally {
                    setLoading(false);
                }
            };
            fetchProduct();
        }
    }, [productId]);

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: {
            title: productData ? productData.title : "",
            Price: productData ? productData.Price : "",
            Offer: productData ? productData.Offer : "",
            Description: productData ? productData.Description : "",
            star: productData ? productData.star : "",
            Colors: productData && productData.Colors ? productData.Colors.join(",") : "",
            img: productData && productData.img ? productData.img.join(",") : ""
        },
        validationSchema: Yup.object({
            title: Yup.string().required("عنوان الزامی است"),
            Price: Yup.number().required("قیمت الزامی است"),
            Offer: Yup.number().min(0).max(100),
            Description: Yup.string().required("توضیحات الزامی است"),
            star: Yup.number().min(0).max(5),
        }),
        onSubmit: async (values) => {
            try {
                setLoading(true);

                const data = {
                    title: values.title,
                    Price: values.Price,
                    Offer: values.Offer,
                    Description: values.Description,
                    star: values.star,
                    Colors: values.Colors ? values.Colors.split(",") : [],
                    img: values.img ? values.img.split(",") : [],
                    View: productData && productData.View ? productData.View : 0,
                    ViP: productData && productData.ViP ? productData.ViP : false,
                };

                if (productId) {
                    await UserApi.put(`/Product/${productId}`, data);
                    toast.success("محصول با موفقیت ویرایش شد");
                } else {
                    await UserApi.post("/Product", data);
                    toast.success("محصول با موفقیت اضافه شد");
                }

                setModal(false);

            } catch (error) {
                toast.error("خطا در ذخیره محصول");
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
                className="bg-white w-full max-w-lg flex justify-center items-center flex-col h-auto px-6 py-8 gap-6 rounded-xl max-h-[80vh] overflow-y-auto"
            >
                {loading ? <Lodings /> : null}
                <h2 className="text-xl font-semibold mb-4">
                    {productId ? "ویرایش محصول" : "افزودن محصول"}
                </h2>
                <div className="flex flex-col gap-4 w-full">
                    <div className="flex flex-col relative">
                        <Input
                            name="title"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.title}
                            className="w-full px-4 text-[1vw] rounded-xl h-10 border outline-none peer focus:border-[#FA541C]"
                        />
                        <label className="absolute peer-focus:text-[#FA541C] top-[-10px] bg-white px-2 right-3 text-sm text-[#404040]">
                            عنوان محصول
                        </label>
                    </div>
                    <div className="flex flex-col relative">
                        <Input
                            name="Price"
                            type="number"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.Price}
                            className="w-full px-4 text-[1vw] rounded-xl h-10 border outline-none peer focus:border-[#FA541C]"
                        />
                        <label className="absolute peer-focus:text-[#FA541C] top-[-10px] bg-white px-2 right-3 text-sm text-[#404040]">
                            قیمت
                        </label>
                    </div>
                    <div className="flex flex-col relative">
                        <Input
                            name="Offer"
                            type="number"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.Offer}
                            className="w-full px-4 text-[1vw] rounded-xl h-10 border outline-none peer focus:border-[#FA541C]"
                        />
                        <label className="absolute peer-focus:text-[#FA541C] top-[-10px] bg-white px-2 right-3 text-sm text-[#404040]">
                            تخفیف
                        </label>
                    </div>
                    <div className="flex flex-col relative">
                        <Input
                            name="star"
                            type="number"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.star}
                            className="w-full px-4 text-[1vw] rounded-xl h-10 border outline-none peer focus:border-[#FA541C]"
                        />
                        <label className="absolute peer-focus:text-[#FA541C] top-[-10px] bg-white px-2 right-3 text-sm text-[#404040]">
                            امتیاز
                        </label>
                    </div>
                    <div className="flex flex-col relative">
                        <textarea
                            name="Description"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.Description}
                            className="w-full px-4 text-[1vw] rounded-xl border outline-none peer focus:border-[#FA541C]"
                            rows={3}
                        />
                        <label className="absolute peer-focus:text-[#FA541C] top-[-10px] bg-white px-2 right-3 text-sm text-[#404040]">
                            توضیحات
                        </label>
                    </div>
                    <div className="flex flex-col relative">
                        <Input
                            name="Colors"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.Colors}
                            className="w-full px-4 text-[1vw] rounded-xl h-10 border outline-none peer focus:border-[#FA541C]"
                        />
                        <label className="absolute peer-focus:text-[#FA541C] top-[-10px] bg-white px-2 right-3 text-sm text-[#404040]">
                            رنگ‌ها
                        </label>
                    </div>
                    <div className="flex flex-col relative">
                        <Input
                            name="img"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.img}
                            className="w-full px-4 text-[1vw] rounded-xl h-10 border outline-none peer focus:border-[#FA541C]"
                        />
                        <label className="absolute peer-focus:text-[#FA541C] top-[-10px] bg-white px-2 right-3 text-sm text-[#404040]">
                            آدرس تصاویر
                        </label>
                    </div>
                </div>
                <div className="w-full mt-6">
                    <Button
                        type="submit"

                        className="w-full py-2 bg-[#FA541C] text-white rounded-md"
                    >
                        ثبت
                    </Button>
                </div>
                <ToastContainer />
            </form>
        </div>
    );
}

export default ModulProductForm;
