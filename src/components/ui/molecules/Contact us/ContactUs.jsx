import { IconList } from "../../../../core/array/IconList";
import Icon from "../../atoms/Icon/Icon";
import P from "../../atoms/Text/P";
import NewSletter from "../Newsletter/NewSletter";

function ContactUs() {
    return (
        <div className="w-[25%] flex justify-center items-end flex-col gap-5 h-full py-3">
            <div className=" w-[90%]">
                <P className={'text-[1vw] text-right'}>!برای دریافت تخفیف های بیشتر ما را دنبال کنید</P>
            </div>
            <div className="flex justify-between items-center gap-3 w-[90%]">
                {IconList.map((item) => (
                    <Icon Icons={item} />
                ))}
            </div>
            <NewSletter />
        </div>
    )
}

export default ContactUs