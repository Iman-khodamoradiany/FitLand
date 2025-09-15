import { useEffect, useState } from 'react'
import Button from '../../atoms/Button/Button'
import './UsersAdmin.css'
import UserApi from '../../../../services/Login'
import UserTabel from '../../molecules/UserTabel/UserTabel';
import P from '../../atoms/Text/P';
import Input from '../../atoms/Input/Input';
import ModucEditeUser from '../../molecules/ModulEditeUser/ModulEditeUser';
import Lodings from '../../molecules/Loding/Loding';

function UsersAdmin() {
    const [AllUser, setAllUser] = useState([]);
    const [Loding, setLoding] = useState(false);
    const [ModalEdite, setModalEdite] = useState(false);
    const [UserId, setUserId] = useState(null)
    useEffect(() => {
        const GetAllUser = async () => {
            try {
                const res = await UserApi.get('/LoginUser');
                setAllUser(res.data);
            } catch (err) {
                console.error(err);
            }
        };

        GetAllUser();
    }, [ModalEdite]);

    return (
        <div className='w-full'>
            <div dir='rtl' className='px-5'>
                <P className={'text-[2vw] list-item'}>لیست کاربران</P>
            </div>
            {AllUser.length === 0 || Loding ? <Lodings /> : null}
            <UserTabel setUserId={setUserId} items={AllUser} setLoding={setLoding} setAllUser={setAllUser} setModalEdite={setModalEdite} />
            {ModalEdite ? <ModucEditeUser userId={UserId} setModalEdite={setModalEdite} /> : null}
        </div>
    )
}

export default UsersAdmin
