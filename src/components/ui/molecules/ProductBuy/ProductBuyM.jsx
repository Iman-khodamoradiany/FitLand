// import P from "../../atoms/Text/P"
// import { useSelector, useDispatch } from "react-redux"
// import Button from "../../atoms/Button/Button"
// import { removeFromCart } from "../../../../core/features/CartSlice"
// import Img from "../../atoms/Img/Img"
// import Icon from "../../atoms/Icon/Icon"
// import { useState } from "react"
// function ProductBuyM() {

//   const cartItems = useSelector(state => state.cart.cart)
//   const dispatch = useDispatch()
//   const [number, SetNumber] = useState(0)


//   function Increase() {
//     SetNumber(number + 1)
//   }
//   function Decrease() {
//     SetNumber(number > 0 ? number - 1 : 0)
//   }


//   return (


//     <div dir="rtl" className=" w-[100%]    gap-5 flex flex-col  ">
//       {cartItems.length === 0 ? (
//         <h2>سبد خرید خالی است</h2>
//       ) : (
//         cartItems.map((item) => (
//           <div
//             key={item.id}
//             className="flex items-center   rounded-[8px]  border-[#D9D9D9]  h-[320px]  w-full  border "
//           >

//             <div className="  w-[50%] h-full ">

//               {item?.img && (
//                 <Img
//                   src={item.img}
//                   className="w-[100%] h-[100%]   rounded-r-[8px]  "
//                 />
//               )}
//             </div>

//             <div className="h-full flex justify-between  items-start flex-col w-1/2 p-3 ">
//               <div className="flex justify-between  w-full ">
//                 <div className=" flex flex-col gap-3">
//                   <div className=" text-[#000306]  text-lg sm:text-xl md:text-[1.2vw] ">

//                     {item?.Description && (
//                       <P>{item.Description}</P>
//                     )}
//                   </div>

//                   {item?.title && (
//                     <P className="  text-[#868686] text-sm sm:text-base">
//                       {item.title}
//                     </P>
//                   )}
//                 </div>
//                 <div className=" flex justify-start items-start p-1">

//                   <Button
//                     onClick={() => dispatch(removeFromCart({ id: item.id }))}
//                     className=" text-white   rounded"
//                   >
//                     <Icon Icons={"zarb"} />
//                   </Button>

//                 </div>

//               </div>

//               <div dir="rtl" className="w-full flex flex-col  py-1 gap-6  ">
//                 <div className="w-full flex flex-col  pt-4  ">
//                   {item?.Price && (
//                     <P
//                       dir="rtl"
//                       className="text-[#032340] text-xl  sm:text-2xl md:text-[1.5vw]"
//                     >
//                       {item.Price} تومان
//                     </P>
//                   )}
//                 </div>

//                 <div className="flex  gap-4 sm:gap-9 items-center w-full flex-wrap">


//                   {item.Offer ? (
//                     <strike className="text-[#ADADAD] line-through pt-1 text-lg sm:text-xl md:text-[1.9vw]">
//                       120000
//                     </strike>
//                   ) : (
//                     <div className="w-full flex line-through  py-1 text-[#ed1c1cc5]">
//                       <P className="text-xs sm:text-sm md:text-base">
//                         این محصول تخفیفی ندارد
//                       </P>
//                     </div>
//                   )}
//                 </div>
//                 <div className=" w-full flex   gap-3  flex-col">
//                   <div className=" flex text-lg sm:text-xl md:text-[1.3vw] text-[#032340] text  gap-2">

//                     <Icon Icons={"copy"} />
//                     <P>size</P>
//                   </div>

//                   <div className=" flex justify-between text-lg sm:text-xl md:text-[1.3vw] text-[#032340] text  gap-2">

//                     <div className=" flex  gap-2 ">

//                       <Icon Icons={"copy"} />
//                       <P>{item.Colors}</P>
//                     </div>

//                     <div className="w-[55%] sm:w-[30%] flex justify-center  items-end z-40 ">
//                       <div className="flex w-full sm:w-[90%] rounded-[4px] p-3 sm:py-2.5 bg-slate-50 border-2 gap-4 justify-center items-center border-[#606060]">
//                         <div className="flex justify-center items-center">
//                           <Button
//                             type="button"
//                             onClick={Increase}
//                             style={{
//                               borderRadius: "30px",
//                               backgroundColor: "rgb(235, 233, 233)",
//                               border: 0,
//                             }}
//                           >
//                             <Icon Icons="ezafe" />
//                           </Button>
//                         </div>

//                         <div className=" text-[1vw]  text-[#606060]">

//                           {number}
//                         </div>

//                         <div
//                           onClick={Decrease}
//                           className="flex justify-center items-center"
//                         >

//                           <Button
//                             onClick={() => HandelAddCart({ SelectProduct })}

//                             style={{
//                               borderRadius: "30px",
//                               backgroundColor: "rgb(235, 233, 233)",
//                               border: 0,
//                             }}
//                           >
//                             <Icon Icons="kam" />
//                           </Button>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>

//         ))
//       )}
//     </div>
//   )
// }

// export default ProductBuyM


















import P from "../../atoms/Text/P"
import { useSelector, useDispatch } from "react-redux"
import Button from "../../atoms/Button/Button"
import { removeFromCart } from "../../../../core/features/CartSlice"
import Img from "../../atoms/Img/Img"
import Icon from "../../atoms/Icon/Icon"
import { useState } from "react"
import Loadingsmall from "../../atoms/loadingsmall/loadingsmall"
import { div } from "framer-motion/client"

function ProductBuyM() {
  const cartItems = useSelector(state => state.cart?.cart ?? []);
  const dispatch = useDispatch();

  const [number, SetNumber] = useState(0)


  function Increase() {
    SetNumber(number + 1)
  }
  function Decrease() {
    SetNumber(number > 0 ? number - 1 : 0)
  }


  return (
    <div dir="rtl" className="w-[100%] gap-5 flex flex-col">
      {cartItems.length === 0 ? (
        <div className=" flex justify-center  flex-col items-center ">
          <P>سبد خرید شما خالی است</P>
        
        </div>
      ) : (
        <>
          {cartItems.map((item) => (
            <div key={item.id} className="flex items-center rounded-[8px] border-[#D9D9D9] h-[320px] w-full border">
              <div className="w-[50%] h-full">
                {item.img && <Img src={item.img} className="w-[100%] h-[100%] rounded-r-[8px]" />}
              </div>
              <div className="h-full flex justify-between items-start flex-col w-1/2 p-3">
                <div className="flex justify-between w-full">
                  <div className="flex flex-col gap-3">
                    {item.description && <P className="text-[#000306] text-lg sm:text-xl md:text-[1.2vw]">{item.description}</P>}
                    {item.title && <P className="text-[#868686] text-sm sm:text-base">{item.title}</P>}
                  </div>
                  <Button onClick={() => dispatch(removeFromCart({ id: item.id }))} className="text-white rounded">
                    <Icon Icons={"zarb"} />
                  </Button>
                </div>

                <div className="w-full flex flex-col py-1 gap-6">
                  {item.Price && <P className="text-[#032340] text-xl sm:text-2xl md:text-[1.5vw]">{item.Price} تومان</P>}
                  {item.offer ? (
                    <strike className="text-[#ADADAD] line-through pt-1 text-lg sm:text-xl md:text-[1.9vw]">{item.offer}</strike>
                  ) : (
                    <P className="text-[#ed1c1cc5] line-through text-xs sm:text-sm md:text-base">این محصول تخفیفی ندارد</P>
                  )}
                </div>

                <div className="w-full flex gap-3 flex-col">
                  <div className="flex text-lg sm:text-xl md:text-[1.3vw] text-[#032340] gap-2">
                    <Icon Icons={"copy"} />
                    <P>size</P>
                  </div>

                  <div className="flex justify-between text-lg sm:text-xl md:text-[1.3vw] text-[#032340] gap-2">
                    <div className=" flex  gap-2 ">

                      <Icon Icons={"copy"} />
                      <P>{item.Colors}</P>
                    </div>

                    <div className="w-[55%] sm:w-[30%] flex justify-center  items-end z-40 ">
                      <div className="flex w-full sm:w-[90%] rounded-[4px] p-3 sm:py-2.5 bg-slate-50 border-2 gap-4 justify-center items-center border-[#606060]">
                        <div className="flex justify-center items-center">
                          <Button
                            type="button"
                            onClick={Increase}
                            style={{
                              borderRadius: "30px",
                              backgroundColor: "rgb(235, 233, 233)",
                              border: 0,
                            }}
                          >
                            <Icon Icons="ezafe" />
                          </Button>
                        </div>

                        <div className=" text-[1vw]  text-[#606060]">

                          {number}
                        </div>

                        <div
                          onClick={Decrease}
                          className="flex justify-center items-center"
                        >

                          <Button
                            onClick={() => HandelAddCart({ SelectProduct })}

                            style={{
                              borderRadius: "30px",
                              backgroundColor: "rgb(235, 233, 233)",
                              border: 0,
                            }}
                          >
                            <Icon Icons="kam" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </>
      )}
    </div>
  )
}

export default ProductBuyM;

