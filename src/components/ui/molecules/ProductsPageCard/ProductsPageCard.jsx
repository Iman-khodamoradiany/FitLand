import { Link } from "react-router-dom"
import Img from "../../atoms/Img/Img"
import P from "../../atoms/Text/P"
import PersianNumber from "../../atoms/PersianNumber/PersianNumber"

function ProductsPageCard({ item }) {
    console.log(item)
    function OfferPrice(offer, price) {
        const Step1 = Number(offer * price) / 100;
        console.log(Step1)
        const Step2 = price - Step1;
        return Number(Step2)
    }

    console.log(OfferPrice())
    return (

        <Link to={`/ProductDetails/${item.id}`} className="flex z-20 overflow-hidden relative rounded-xl justify-between items-start flex-col text-right bg-[#F9F9F9]" dir="rtl">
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
                <div className="text-[1vw]">
                    {item.Offer ?
                        <div className="flex justify-start items-center gap-2">
                            <P><PersianNumber Number={OfferPrice(item.Offer, item.Price)} />تومان</P>
                            <div className="relative text-[#868686]">
                                <P><PersianNumber Number={item.Price} />تومان</P>
                                <div className="w-full h-[1px] bg-[#868686] absolute top-1/2"></div>
                            </div>
                        </div> :
                        <P><PersianNumber Number={item.Price} /> تومان</P>
                    }

                </div>
                <div className="flex justify-center items-center colors">
                    {item.Colors.map((item) => (
                        <div className={`w-[20px] h-[20px] rounded-[50%] me-[-10px]`} style={{ backgroundColor: item }}></div>
                    ))}
                </div>
            </div>
            {item.Offer && (
                <div className="absolute text-white z-10 text-[1vw] right-0 flex justify-center items-center top-0 bg-[#FA541C] w-[90px] py-2 rounded-[0_11px_0_20px]">
                    <P>%<PersianNumber Number={item.Offer} /></P>
                </div>
            )}
        </Link>
    )
}
export default ProductsPageCard