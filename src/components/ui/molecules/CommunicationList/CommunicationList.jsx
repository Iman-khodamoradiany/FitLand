import { Contact_Information } from "../../../../core/array/Contact_Information";
import { PopularList } from "../../../../core/array/PopularList";
import { Services } from "../../../../core/array/Services";
import { Shopping } from "../../../../core/array/Shopping";
import InfoList from "../InfoList/InfoList";

function CommunicationList() {
    return (
        <div className="flex justify-end gap-10 items-end w-3/4">
            <InfoList items={Contact_Information} title={"اطلاعات تماس"} />
            <InfoList items={Shopping} title={"راهنمای خرید"} />
            <InfoList items={Services} title={"خدمات مشتریان"} />
            <InfoList items={PopularList} title={"محبوب‌ترین‌ها"} />
        </div>

    )
}

export default CommunicationList