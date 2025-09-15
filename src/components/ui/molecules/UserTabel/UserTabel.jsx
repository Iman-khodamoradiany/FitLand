import UserApi from "../../../../services/Login";
import Button from "../../atoms/Button/Button";

function UserTabel({ items, setLoding, setAllUser, setUserId, setModalEdite }) {
    async function HandelDeleteUser(id) {
        setLoding(true)
        try {
            await UserApi.delete(`/LoginUser/${id}`);
            const res = await UserApi.get('/LoginUser');
            setAllUser(res.data);
        } catch (err) {
            alert('مشکلی در ارتباط با سرور');
        } finally {
            setLoding(false)
        }
    }

    const HandelEdite = (id) => {
        setUserId(id)
        setModalEdite(true)
    }
    return (
        <table className="w-full text-sm text-left text-gray-700 border border-gray-200 rounded-lg">
            <thead className="bg-gray-100 text-xs uppercase text-gray-600">
                <tr>
                    <th scope="col" className="px-3 py-2 whitespace-nowrap">ID</th>
                    <th scope="col" className="px-3 py-2 whitespace-nowrap">Email</th>
                    <th scope="col" className="px-3 py-2 whitespace-nowrap">Phone</th>
                    <th scope="col" className="px-3 py-2 whitespace-nowrap">Role</th>
                    <th scope="col" className="px-3 py-2 whitespace-nowrap">User Name</th>
                    <th scope="col" className="px-3 py-2 whitespace-nowrap text-right">Actions</th>
                </tr>
            </thead>
            {items &&
                <tbody>
                    {items.map((item) => (
                        <tr className="bg-white border-b hover:bg-gray-50 h-[60px]">
                            <th scope="row" className="px-3 py-2 font-medium text-gray-900 whitespace-nowrap">
                                {item.id}
                            </th>
                            <td className="px-3 py-2 whitespace-nowrap">{item.email ? item.email : '-'}</td>
                            <td className="px-3 py-2 whitespace-nowrap">{item.phoneNumber ? item.phoneNumber : '-'}</td>
                            <td className="px-3 py-2 whitespace-nowrap">{item.role ? item.role : '-'}</td>
                            <td className="px-3 py-2 whitespace-nowrap">{item.UserName ? item.UserName : '-'}</td>
                            <td className="px-3 py-2 whitespace-nowrap">
                                <div className="flex justify-end gap-2">
                                    <Button
                                        onClick={() => HandelEdite(item.id)}
                                        className="bg-blue-500 hover:bg-blue-600 text-white rounded-md px-3 py-1 text-xs">
                                        Edit
                                    </Button>
                                    <Button
                                        onClick={() => HandelDeleteUser(item.id)}
                                        className="bg-red-500 hover:bg-red-600 text-white rounded-md px-3 py-1 text-xs">
                                        Remove
                                    </Button>
                                </div>
                            </td>
                        </tr>

                    ))}
                </tbody>
            }
        </table>

    )
}

export default UserTabel