import { Link } from "react-router-dom"
import Icon from "../../atoms/Icon/Icon"
import P from "../../atoms/Text/P"

function DesignLogin({ Step }) {
    const ProductsImg = ['./Login/image-339.png', './Login/2.png', './Login/3.png']
    console.log(ProductsImg[2])
    return (
        <div className={`flex flex-col justify-center items-center w-1/2 h-full bg-gray-900 bg-[url('${ProductsImg[Step - 1]}')] bg-no-repeat bg-cover bg-center`}>
            <div className="flex justify-start items-center flex-col gap-8">
                <Icon Icons={'Logo'} />
                <div className="flex justify-end items-center text-[1.2vw] text-white gap-2">
                    <Link to={'/'}>برگشت به صفحه اصلی</Link>
                    <Icon Icons={'LoginIcon'} />
                </div>
            </div>
        </div>
    )
}

export default DesignLogin