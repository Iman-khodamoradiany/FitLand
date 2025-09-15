import Button from "../../atoms/Button/Button";
import Icon from "../../atoms/Icon/Icon";
import Img from "../../atoms/Img/Img";
import P from "../../atoms/Text/P";

function Profile() {
    return (
        <div className="w-full flex justify-center itmes-center flex-col gap-3">
            <div className="flex mx-auto w-[100px] h-[100px] justify-center items-center relative">
                <Img className={'w-full h-full rounded-[50%]'} src={'./UserPrrofile/adminProfile.jpg'} />
                <div className="absolute bottom-0 right-0">
                    <Button className={'bg-white rounded-full p-1'}>
                        <Icon Icons={'ImgPlus'} />
                    </Button>
                </div>
            </div>
            <div className="flex justify-center items-center">
                <P>ایمان خدامرادیانی</P>
            </div>
            <div className="flex justify-center items-center text-[1vw]">
                <P>imankhodamoradiany@gmail.com</P>
            </div>
        </div>
    )
}

export default Profile