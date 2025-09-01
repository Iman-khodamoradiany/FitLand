import useRatingStar from "../../../../hook/useRatingStar/useRatingStar";
import Icon from "../../atoms/Icon/Icon";
import Img from "../../atoms/Img/Img";
import P from "../../atoms/Text/P";

function ProductsItem({ items }) {
    const PointProducts = useRatingStar(3)
    return (
        <div className="grid grid-cols-[1fr_1fr_1fr]" dir="rtl">
            {/* {items.map((item) => { */}
            <div className="flex justify-start items-start flex-col text-right">
                <div className="w-full">
                    <Img src={'https://i.postimg.cc/0jQY0C8J/Sport-T-Shirt.jpg'} />
                </div>
                <div className="w-full flex justify-start items-start flex-col">
                    <div>
                        <div>
                            <P>تیشرت زنانه کد 1727</P>
                        </div>
                        <div className="flex justify-center items-center">
                            {PointProducts.map((item) => (
                                <Icon Icons={item} />
                            ))}
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProductsItem;