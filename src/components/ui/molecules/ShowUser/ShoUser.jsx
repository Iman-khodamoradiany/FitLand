import { useEffect, useState } from "react"
import Button from "../../atoms/Button/Button"
import Icon from "../../atoms/Icon/Icon"
import PersianNumber from "../../atoms/PersianNumber/PersianNumber"
import P from "../../atoms/Text/P"
import UserApi from "../../../../services/Login"
import './ShoUser.css'

function ShowUser({ setEdite }) {
    const [User, setUser] = useState();
    useEffect(() => {
        const GetInfouser = async () => {
            const respose = await UserApi.get('/LoginUser');
            console.log(respose)
            console.log(JSON.parse(localStorage.getItem('site')).token)
            const findUser = respose.data.find(item => item.token == JSON.parse(localStorage.getItem('site')).token)
            setUser(findUser)
        }
        GetInfouser()
    }, [])


    const HandelButton = () => {
        setEdite(true)
    }
    return (
        <div className="w-full h-full flex justify-start items-end flex-col gap-10">
            <div dir="rtl" className="w-full px-5">
                <P className={'list-item text-[2vw] text-[#404040]'}>حساب کاربری</P>
            </div>
            {User ?
                <div className="border w-full px-5 py-7 rounded-xl flex justify-start items-start flex-col gap-4" dir="rtl">
                    <div className="flex  w-full justify-between items-center">
                        <div className="flex justify-start items-start flex-col gap-3">
                            <P className={'text-[1.5vw] text-[#606060]'}>نام و نام خانوادگی</P>
                            <P>{User.UserName}</P>
                        </div>
                        <div className="flex justify-start items-start flex-col gap-3">
                            <P className={'text-[1.5vw] text-[#606060]'}>شماره تماس</P>
                            <P><PersianNumber Number={User.phoneNumber} /></P>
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
                            <P>{User.email}</P>
                        </div>

                    </div>
                </div> :
                <div className={`fixed z-50 w-full h-full bg-[#0707079d] top-0 left-0`}>
                    <div className="fixed top-1/2 left-1/2 translate-x-[-50%] translate-y-[-50%] w-[100px] h-[100px] bg-white rounded-xl flex justify-center items-center">
                        <div className="loader"></div>
                    </div>
                </div>
            }
        </div>

    )
}

export default ShowUser