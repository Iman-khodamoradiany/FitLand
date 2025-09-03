import { Link } from "react-router-dom";
import useRatingStar from "../../../../hook/useRatingStar/useRatingStar";
import Icon from "../../atoms/Icon/Icon";
import Img from "../../atoms/Img/Img";
import PersianNumber from "../../atoms/PersianNumber/PersianNumber";
import P from "../../atoms/Text/P";
import RatingStar from "../RatingStar/RatingStar";
import ProductsCard from "../ProductCard/ProductsCard";

function ProductsItem({ items = [] }) {
    console.log(items)
    return (
        <div className="grid grid-cols-[1fr_1fr_1fr] mt-3 my-7 gap-5 w-full" dir="rtl">
            {items.map((item) => (
                <ProductsCard item={item} />
            ))}
        </div>
    )
}

export default ProductsItem;