import './Loding.css'
function Lodings() {
    return (
        <div className="w-full h-full overflow-x-auto rounded-xl p-4">
            <div className={`fixed z-50 w-full h-full bg-[#0707079d] top-0 left-0`}>
                <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100px] h-[100px] bg-white rounded-xl flex justify-center items-center">
                    <div className="loader"></div>
                </div>
            </div>
        </div>

    )
}

export default Lodings