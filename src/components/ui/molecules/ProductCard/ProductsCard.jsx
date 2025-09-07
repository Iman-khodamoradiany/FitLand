import { Link } from "react-router-dom"
import P from "../../atoms/Text/P"
import RatingStar from "../RatingStar/RatingStar"
import PersianNumber from "../../atoms/PersianNumber/PersianNumber"
import Img from "../../atoms/Img/Img"

function ProductsCard({ item, ...props }) {
    console.log(item.img)
    return (
        <Link {...props} to={`/ProductDetails/${item.id}`} className="flex rounded-lg justify-between items-start flex-col text-right bg-[#F9F9F9] overflow-hidden" dir="rtl">
            <div className={`w-full h-[230px] bg-no-repeat bg-cover scale-[1] bg-transparent`}>
                <Img className={'w-full h-full'} src={item.img[0]} />
            </div>
            <div className="w-full h-1/2 flex justify-start items-start flex-col gap-3 p-3 text-[1.2vw]">
                <div className="flex justify-between item-center w-full">
                    <P>{item.title}</P>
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
            {item.offer && (
                <div>
                    <P>{item.offer}</P>
                </div>
            )}
        </Link>

    )
}

export default ProductsCard