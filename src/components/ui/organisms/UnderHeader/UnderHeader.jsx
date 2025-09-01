/* This code snippet is a React component named `UnderHeader`. Here's a breakdown of what it does: */
import Information from "../../molecules/UnderHeaderMolecules/Information"
import Img from "../../atoms/Img/Img"
import LeftItems from "../../molecules/UnderHeaderMolecules/LeftItems"
function UnderHeader() {
    return (
        <>
            <div className=" w-full flex flex-col   " >
                <div className="w-[100%] flex   ">

                    <div className="w-[30%] ">
                        <LeftItems />
                    </div>

                    <div className="w-[35%]  ">
                        <Img src="../public/Homepage/rider.png" className=" translate-y-[15%] scale-[1.3]" />
                    </div>
                    <div className="w-[45%]">
                        <Information />
                    </div>
                </div>

                <div className="background">

                </div>
            </div>

        </>
    )
}
export default UnderHeader