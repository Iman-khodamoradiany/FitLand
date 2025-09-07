import Icon from "../../atoms/Icon/Icon"
import P from "../../atoms/Text/P"

function DesignLogin() {
    return (
        <div className="flex flex-col justify-center items-center w-1/2 h-full bg-gray-900 bg-[url('./Login/image-339.png')] bg-no-repeat bg-cover bg-center">
            <div className="flex justify-start items-center flex-col gap-8">
                <Icon Icons={'Logo'} />
                <div className="flex justify-end items-center text-[1.2vw] text-white gap-2">
                    <P>برگشت به صفحه اصلی</P>
                    <Icon Icons={'LoginIcon'} />
                </div>
            </div>
        </div>
    )
}

export default DesignLogin