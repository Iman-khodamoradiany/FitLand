// import Icon from "../../atoms/Icon/Icon"
// import Img from "../../atoms/Img/Img"
// import P from "../../atoms/Text/P"
// function ProductDetailsFirstRigth({ Data }) {
//     return (
//         <>

//             <div className="flex flex-col gap-6  w-[100%]">
//                 <div >

//                     {Data && (

//                         <Img className="w-[100%]    " src={Data.img} />
//                     )}
//                 </div>


//                 {Data && (
//                     <div className=" bg-pink-100 w-[100%] justify-between gap-3   flex  items-center" >
//                         <div className="w-[15%] flex justify-center  items-center  py-2  flex-col gap-2 rounded-[8px] border-2 border-[#CBCBCB] bg-[#EDEDED]">
//                             <Icon Icons={"gallery"} />
//                             <div dir="rtl" className="w-[100%] text-[0.9vw] flex justify-center items-center bg-slate-400">

//                                 <P>4+ تصاویر بیشتر</P>
//                             </div>
//                         </div>
//                         <Img className="w-[15%]   rounded-[8px] border-2 border-[#CBCBCB]" src={Data.img} />
//                         <Img className="w-[15%]  rounded-[8px] border-2 border-[#CBCBCB]" src={Data.img} />
//                         <Img className="w-[15%]  rounded-[8px] border-2 border-[#CBCBCB]" src={Data.img} />
//                         <Img className="w-[15%]  rounded-[8px] border-2 border-[#CBCBCB]" src={Data.img} />
//                         <Img className="w-[15%]  rounded-[8px] border-2 border-[#CBCBCB]" src={Data.img} />

//                     </div>

//                 )}
//             </div>

//         </>
//     )
// }
// export default ProductDetailsFirstRigth
import Icon from "../../atoms/Icon/Icon"
import Img from "../../atoms/Img/Img"
import P from "../../atoms/Text/P"

function ProductDetailsFirstRigth({ Data }) {
    return (
        <>
            <div className="flex flex-col gap-3 w-full">
                <div>
                    {Data && <Img className="w-[100%] h-[55vh] object-cover" src={Data.img} />}
                </div>

                {Data && (
                    <div className="bg-pink-100 w-full flex items-center gap-1 
                          overflow-x-auto md:overflow-visible md:flex-nowrap 
                          scrollbar-hide">
                        <div className="w-[40%] sm:w-[10%] md:w-[15%] flex flex-col gap-2 items-center justify-center 
                     py-4  rounded-[8px] border-2 border-[#CBCBCB] bg-[#EDEDED] flex-shrink-0">
                            <Icon Icons={"gallery"} />
                            <div
                                dir="rtl"
                                className="w-full text-[1.7vw]  md:text-[0.8vw] flex justify-center items-center rounded-md"
                            >
                                <P>4+ تصاویر بیشتر</P>
                            </div>
                        </div>


                        <div className=" bg-pink-100 w-[100%]   justify-between    flex  items-center">

                            <Img

                                className=" w-[70%] sm:w-[10%] md:w-[17%]       rounded-[8px] border-2 border-[#CBCBCB] flex-shrink-0"
                                src={Data.img}
                            />
                            <Img

                                className=" w-[70%] sm:w-[10%] md:w-[17%]      rounded-[8px] border-2 border-[#CBCBCB] flex-shrink-0"
                                src={Data.img}
                            /> <Img

                                className=" w-[70%] sm:w-[10%] md:w-[17%]      rounded-[8px] border-2 border-[#CBCBCB] flex-shrink-0"
                                src={Data.img}
                            /> <Img

                                className=" w-[70%] sm:w-[10%] md:w-[17%]      rounded-[8px] border-2 border-[#CBCBCB] flex-shrink-0"
                                src={Data.img}
                            /> <Img

                                className=" w-[70%] sm:w-[10%] md:w-[17%]      rounded-[8px] border-2 border-[#CBCBCB] flex-shrink-0"
                                src={Data.img}
                            />
                        </div>

                    </div>
                )}
            </div>
        </>
    )
}

export default ProductDetailsFirstRigth
