import { useState } from "react"
import Button from "../../atoms/Button/Button"
import Icon from "../../atoms/Icon/Icon"
import Input from "../../atoms/Input/Input"
import PersianNumber from "../../atoms/PersianNumber/PersianNumber"
import P from "../../atoms/Text/P"
import EditUser from "../../molecules/EditeUser/EditeUser"
import ShowUser from "../../molecules/ShowUser/ShoUser"

function InfoUser() {
    const [Edite, setEdite] = useState(false)
    return (
        <>
            {Edite ? <EditUser setEdite={setEdite} /> : <ShowUser setEdite={setEdite} />}
        </>
    )
}

export default InfoUser