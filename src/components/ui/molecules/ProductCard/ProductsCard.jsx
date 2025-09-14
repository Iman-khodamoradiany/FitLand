import { Link } from "react-router-dom"
import P from "../../atoms/Text/P"
import RatingStar from "../RatingStar/RatingStar"
import PersianNumber from "../../atoms/PersianNumber/PersianNumber"

import Icon from "../../atoms/Icon/Icon"

function ProductsCard({ id, item, ...props }) {


    return (
        <>


            {id == 1 ? (

                < Link {...props} to={`/ProductDetails/${item.id}`
                } className="flex rounded-2xl h-[480px] justify-end  items-end flex-col border-2 border-[#EDEDED] dark:border-[#5c5b5b] dark:bg-[#2a2a2a] dark:text-[#a5a5a5]   bg-[#FFFFFF] overflow-hidden" >
                    <div className={`w-full flex  h-3/4 bg-no-repeat bg-cover scale-[1] bg-transparent`}
                        style={{ backgroundImage: `url(${item.img[0]})` }}>
                        <div dir="ltr" className="w-[100%]  flex m-2 h-[40px] ">
                            {item.ViP ? (
                                <Icon Icons={"vip"} />
                            ) : ""}

                            {item.Offer ? (

                                <div className=" w-[10%] rounded-full flex justify-center items-center bg-[#67AAE6]">
                                    <P className="text-sm text-[#000000] sm:text-base">{item.Offer}%</P>
                                </div>
                            ) : ""}

                        </div>
                    </div>
                    <div dir="rtl" className="w-full h-1/2 flex justify-start items-start flex-col gap-3 p-3 ">
                        <div className="flex text-[1.4vw] justify-between item-center w-full">
                            <P>{item.title}</P>
                        </div>
                        <div className="text-[1.1vw]">
                            <P><PersianNumber Number={item.Price} /> تومان</P>
                        </div>
                        {item.sizestring && (

                            <div className="flex ">

                                <P className={"w-[100%] dark:text-[#a5a5a5] text-[#404040]"}>{` از سایز ${item.sizestring[0]} تا ${item.sizestring[item.sizestring.length - 1]}`}</P>


                            </div>
                        )}
                        <div className="flex justify-center items-center colors">
                            {item.Colors.map((item) => (
                                <div className={`w-[20px] h-[20px] rounded-[50%] me-[-10px]`} style={{ backgroundColor: item }}></div>
                            ))}
                        </div>
                    </div>
                    {
                        item.offer && (
                            <div>
                                <P>{item.offer}</P>
                            </div>
                        )
                    }
                </Link >
            ) : ""}


        </>

    )
}
export default ProductsCard