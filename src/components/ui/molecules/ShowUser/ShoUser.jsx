import Button from "../../atoms/Button/Button"
import Icon from "../../atoms/Icon/Icon"
import PersianNumber from "../../atoms/PersianNumber/PersianNumber"
import P from "../../atoms/Text/P"

function ShowUser({ setEdite }) {
    const HandelButton = () => {
        setEdite(true)
    }
    return (
        <div className="w-full h-full flex justify-start items-end flex-col gap-10">
            <div dir="rtl" className="w-full px-5">
                <P className={'list-item text-[2vw] text-[#404040]'}>حساب کاربری</P>
            </div>
            <div className="border w-full px-5 py-7 rounded-xl flex justify-start items-start flex-col gap-4" dir="rtl">
                <div className="flex  w-full justify-between items-center">
                    <div className="flex justify-start items-start flex-col gap-3">
                        <P className={'text-[1.5vw] text-[#606060]'}>نام و نام خانوادگی</P>
                        <P>ایمان خدامرادیانی</P>
                    </div>
                    <div className="flex justify-start items-start flex-col gap-3">
                        <P className={'text-[1.5vw] text-[#606060]'}>شماره تماس</P>
                        <P><PersianNumber Number={"09187595845"} /></P>
                    </div>
                    <div>
                        <Button onClick={HandelButton}>
                            <Icon Icons={'Edite'} />
                        </Button>
                    </div>
                </div>
                <div>
                    <div className="flex justify-start items-start flex-col gap-3">
                        <P className={'text-[1.5vw] text-[#606060]'}>ایمیل</P>
                        <P>imankhodamoradiany@gmail.com</P>
                    </div>

                </div>
            </div>
        </div>

    )
}

export default ShowUser