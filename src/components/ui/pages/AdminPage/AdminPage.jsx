import { useState } from "react"
import { AdminUser } from "../../../../core/array/AdminUser"
import Button from "../../atoms/Button/Button"
import Icon from "../../atoms/Icon/Icon"
import Img from "../../atoms/Img/Img"
import P from "../../atoms/Text/P"
import Profile from "../../molecules/Profile/Profile"
import { useNavigate } from "react-router-dom"
import AdminList from "../../molecules/AdminList/AdminList"
import HandelDashbordAdmin from "../../organisms/HandelDashbordAdmin/HandelDashcordAdmin"

function AdminPage() {
    const [ListSelect, setListSelect] = useState('InfoUser');

    return (
        <div className="h-[90vh] mx-auto flex justify-center items-center mt-8 w-[85%] gap-5">
            <div className="w-3/4 h-full flex justify-center items-start">
                <HandelDashbordAdmin title={ListSelect} />
            </div>
            <article className="px-5 flex-col w-1/4 h-full bg-[linear-gradient(to_bottom,#FEEEE8,#FFFFFF)] rounded-xl flex justify-center gap-10 items-start py-10">
                <Profile />
                <AdminList setListSelect={setListSelect} />
            </article>
        </div>

    )
}

export default AdminPage