import { Link } from "react-router-dom";
import useRatingStar from "../../../../hook/useRatingStar/useRatingStar";
import Icon from "../../atoms/Icon/Icon";
import Img from "../../atoms/Img/Img";
import PersianNumber from "../../atoms/PersianNumber/PersianNumber";
import P from "../../atoms/Text/P";
import RatingStar from "../RatingStar/RatingStar";

function ProductsItem({ items = [] }) {
    console.log(items)
    
    return (
        <div className="grid grid-cols-[1fr_1fr_1fr] mt-3 my-7 gap-5 w-full" dir="rtl">
            {items.map((item) => (
                <Link to={`/ProductDetails/${item.id}`}  className="flex justify-start items-start flex-col text-right bg-[#F9F9F9] rounded-[15px_15px_0_0] overflow-hidden">
                    <div className={`w-full h-[250px] bg-no-repeat  bg-cover  bg-center`} 
                    style={{ backgroundImage: `url(${item.img[0]})` }}>

                    </div>
                    <div className="w-full flex justify-start items-start flex-col gap-3 p-3 text-[1vw]">
                        <div className="flex justify-between item-center w-full">
                            <div>
                                <P>{item.title}</P>
                            </div>
                            <div className="flex justify-center items-center gap-1">
                                <RatingStar Ratint={item.star} />

                            </div>
                        </div>
                        <div className="line-clamp-1">
                            <P className={"w-[170px]"}>{item.Description}</P>
                        </div>
                        <div>
                            <P><PersianNumber Number={item.Price} /> تومان</P>
                        </div>
                        <div className="flex justify-center items-center colors">
                            {item.Colors.map((item) => (
                                <div className={`w-[20px] h-[20px] rounded-[50%] me-[-10px]`} style={{ backgroundColor: item }}></div>
                            ))}
                        </div>
                    </div>
                </Link>
            ))}
        </div>
    )
}

export default ProductsItem;