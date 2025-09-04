import Icon from "../../atoms/Icon/Icon"
import P from "../../atoms/Text/P"

function Footerfooter() {
    return (
        <div className="w-full flex justify-center flex-col gap-4 py-3 text-[#ADADAD] text-[1vw]">
            <div className="w-full h-[2px] bg-[#CBCBCB]"></div>
            <div className="flex justify-between items-center w-[90%] mx-auto">
                <div className="flex justify-start items-center gap-2">
                    <P>طراحی شده توسط گروه 8 دوره طراحی رابط کاربری احسان عزتی</P>
                    <Icon Icons={'House'} />
                </div>
                <div className="flex justify-start items-center gap-2">
                    <P>تمامی حقوق مادی و معنوی این وب‌سایت برای مجموعه فیت‌لند محفوظ می‌باشد.</P>
                    <Icon Icons={'shield'} />
                </div>

            </div>
        </div>
    )
}

export default  Footerfooter