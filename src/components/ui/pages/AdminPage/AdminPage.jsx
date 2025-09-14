import Img from "../../atoms/Img/Img"
import P from "../../atoms/Text/P"

function AdminPage() {
    return (
        <div className="h-[90vh] mx-auto flex justify-center items-center mt-2 w-[85%] gap-5">
            <div className="w-3/4 h-full bg-blue-700"></div>
            <article className="w-1/4 h-full bg-red-500 flex justify-center items-start py-10">
                <div>
                    <div className="w-full">
                        <Img className={'w-[100px] h-[100px] rounded-[50%]'} src={'./UserPrrofile/adminProfile.jpg'} />
                    </div>
                    <div>
                        <P>ایمان خدامرادیانی</P>
                    </div>
                    <div>
                        <P>imankhodamoradiany@gmail.com</P>
                    </div>
                </div>
                <div></div>
            </article >

        </div >

    )
}

export default AdminPage