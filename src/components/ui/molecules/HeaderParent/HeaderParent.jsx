import FirstHead from "./FirstHead"
import HeaderChild from "./HeaderChild"
function HeaderParent() {
    return (
        <>
            <div className="  flex flex-col w-full ">
                <div >
                    <FirstHead />
                </div>



                <div  >
                    <HeaderChild />
                </div>
            </div>
        </>
    )
}
export default HeaderParent