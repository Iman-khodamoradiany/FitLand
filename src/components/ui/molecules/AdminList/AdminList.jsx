import { useState } from "react";
import { AdminUser } from "../../../../core/array/AdminUser"
import Button from "../../atoms/Button/Button"
import Icon from "../../atoms/Icon/Icon"
import P from "../../atoms/Text/P"

function AdminList({ setListSelect }) {
    const [active, setActive] = useState(0);
    const [Exite, setExite] = useState(false);

    const HandelButton = (item, index) => {
        setActive(index)
        console.log(active)
        setListSelect(item.to)
    }

    const Exit = () => {
        setExite(true)
        localStorage.removeItem('site')
        window.location.reload(false)
    }
    return (
        <div className="h-full z-50 flex justify-between py-5 items-end flex-col w-full">
            {AdminUser.map((item, index) => (
                <Button
                    onClick={() => HandelButton(item, index)}
                    className={`flex justify-end items-center border-b w-full gap-3 pb-6 ${active == index ? 'text-[#194165] border-b-[#194165]' : null}`}>
                    <P>{item.title}</P>
                    <Icon Icons={item.Icon} active={active == index && '#194165'} />
                </Button>
            ))}
            <Button className={`flex justify-end items-center w-full gap-3 pb-6 ${Exite ? 'text-[#194165] border-b-[#194165]' : null}`}
                onClick={Exit}
                onBlur={() => setExite(false)}>
                <P>خروج</P>
                <Icon Icons={'Exit'} active={Exite && '#194165'} />
            </Button>
        </div>
    )
}

export default AdminList