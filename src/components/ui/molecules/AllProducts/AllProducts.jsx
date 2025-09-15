import { toast, ToastContainer } from "react-toastify"
import Button from "../../atoms/Button/Button"
import Img from "../../atoms/Img/Img"
import PersianNumber from "../../atoms/PersianNumber/PersianNumber"
import UserApi from "../../../../services/Login"
import { useEffect, useState } from "react"

function AllProducts({ setProduct, setLoding }) {
    const [AllProduct, setAllProduct] = useState([])

    useEffect(() => {
        const GetAllProduct = async () => {
            try {
                const response = await UserApi.get("/Product")
                setAllProduct(response.data)
                setProduct(response.data)
                setLoding(false)
            } catch (e) {
                console.error(e)
            }
        }
        GetAllProduct()
    }, [])

    const HandelDeletProduct = async (id) => {
        try {
            await UserApi.delete(`/Product/${id}`)
            toast.success("محصول مورد نظر حذف شد")
            setAllProduct(items => items.filter(item => item.id !== id))

        } catch (err) {
            toast.error("خطا")
        }
    }

    const HandelButton = (id) => {
        setProduct(id)

    }

    return (
        <div className="overflow-x-auto">
            <ToastContainer />
            <table className="min-w-full text-sm text-left text-gray-700 border border-gray-200 rounded-lg">
                <thead className="bg-gray-100 text-xs uppercase text-gray-600">
                    <tr>
                        <th className="px-3 py-2">ID</th>
                        <th className="px-3 py-2 w-24">تصویر</th>
                        <th className="px-3 py-2">عنوان</th>
                        <th className="px-3 py-2">تخفیف</th>
                        <th className="px-3 py-2">امتیاز</th>
                        <th className="px-3 py-2">توضیحات</th>
                        <th className="px-3 py-2 text-right">قیمت</th>
                        <th className="px-3 py-2 text-right">رنگ‌ها</th>
                        <th className="px-3 py-2 text-right">سایز</th>
                        <th className="px-3 py-2 text-center">عملیات</th>
                    </tr>
                </thead>
                <tbody>
                    {AllProduct.map((item) => (
                        <tr key={item.id} className="bg-white border-b hover:bg-gray-50 h-[60px]">
                            <td className="px-3 py-2">{item.id}</td>
                            <td className="px-3 py-2">
                                <div className="w-20 h-20 flex items-center justify-center">
                                    <Img
                                        className="w-full h-full object-cover rounded-md shadow"
                                        src={item.img}
                                        alt={item.title}
                                    />
                                </div>
                            </td>
                            <td className="px-3 py-2">{item.title || "-"}</td>
                            <td className="px-3 py-2">{item.Offer || "-"}</td>
                            <td className="px-3 py-2">{item.star || "-"}</td>
                            <td className="px-3 py-2">{item.Description || "-"}</td>
                            <td className="px-3 py-2 text-right">
                                <PersianNumber Number={item.Price || "-"} />
                            </td>
                            <td className="px-3 py-2">
                                {item.Colors?.length > 0 ? (
                                    item.Colors.map((c, i) => <span key={i} className="ml-1">{c}</span>)
                                ) : "-"}
                            </td>
                            <td className="px-3 py-2">
                                {item.sizestring?.length > 0 ? (
                                    item.sizestring.map((s, i) => <span key={i} className="ml-1">{s}</span>)
                                ) : "-"}
                            </td>
                            <td className="px-3 py-2 text-center">
                                <div className="flex justify-center gap-2">
                                    <Button className="bg-blue-500 hover:bg-blue-600 text-white text-xs px-3 py-1 rounded">ویرایش</Button>
                                    <Button
                                        onClick={() => HandelDeletProduct(item.id)}
                                        className="bg-red-500 hover:bg-red-600 text-white text-xs px-3 py-1 rounded"
                                    >
                                        حذف
                                    </Button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default AllProducts
