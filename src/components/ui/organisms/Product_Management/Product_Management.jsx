import { useEffect, useState } from "react"
import P from "../../atoms/Text/P"
import UserApi from "../../../../services/Login"
import Img from "../../atoms/Img/Img"
import PersianNumber from "../../atoms/PersianNumber/PersianNumber"
import AllProducts from "../../molecules/AllProducts/AllProducts"
import ModulProducts from "../../molecules/ModulProducts/ModulProducts"
import Lodings from "../../molecules/Loding/Loding"

function Product_Management() {
    const [Modal, setModal] = useState(false);
    const [Product, setProduct] = useState();
    const [Loding, setLoding] = useState(false)
    return (
        <div dir="rtl" className="w-full h-full overflow-y-auto px-4">
            <div className="flex items-center justify-between mb-4">
                <P className="list-item text-[2vw]">لیست محصولات</P>
                <button className="bg-[#FA541C] hover:bg-[#be522e] text-white px-4 py-2 rounded" onClick={() => setModal(true)}>افزودن محصول</button>
            </div>
            {Loding ? <Lodings /> : null}
            <AllProducts setProduct={setProduct} setModal={setModal} setLoding={setLoding} />
            {Modal ? <ModulProducts item={Product} setModal={setModal} setLoding={setLoding} /> : null}
        </div>
    )
}
export default Product_Management
