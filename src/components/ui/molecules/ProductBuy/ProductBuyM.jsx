import P from "../../atoms/Text/P"
import { useSelector, useDispatch } from "react-redux"
import Button from "../../atoms/Button/Button"
import { removeFromCart } from "../../../../core/features/CartSlice"
import Img from "../../atoms/Img/Img"
import Icon from "../../atoms/Icon/Icon"

function ProductBuyM() {
  const cartItems = useSelector((state) => state.cart.cart)
  const dispatch = useDispatch()

  return (
    <div dir="rtl" className=" w-[100%] bg-yellow-300   gap-4 flex flex-col  ">
      {cartItems.length === 0 ? (
        <h2>سبد خرید خالی است</h2>
      ) : (
        cartItems.map((item) => (
          <div
            key={item.id}
            className="flex items-center   rounded-[8px] bg-red-400 border-[#D9D9D9]  h-[250px]  w-full  border "
          >

            <div className="  w-[50%] h-full ">

              {item.SelectProduct?.img && (
                <Img
                  src={item.SelectProduct.img}
                  className="w-[100%] h-[100%]    rounded-r-[8px]  "
                />
              )}
            </div>

            <div className="h-full flex justify-between items-start flex-col w-1/2 p-3">
              <div className="flex justify-between items-center w-full">
                <P>کفش نایک مدل 2024</P>
                <Icon Icons={'zarb'} />
              </div>
              <div>
                <P>کفش بسکتبال</P>
              </div>
              <div>
                <P>1,200,000</P>
              </div>
              <div>
                <div>
                  <div></div>
                  <div></div>
                </div>
              </div>
              <div></div>
            </div>

            {/* <div className=" w-[50%] flex  bg-green-500   justify-between h-[35vh] p-3 ">

              <div className="flex flex-col  gap-4">
                <div className=" text-[#000306]  text-lg sm:text-xl md:text-[1.2vw] ">
                  {item.SelectProduct?.Description && (
                    <P>{item.SelectProduct.Description}</P>
                  )}
                </div>

                {item.SelectProduct?.title && (
                  <P className="  text-[#868686] text-sm sm:text-base">
                    {item.SelectProduct.title}
                  </P>
                )}

              </div>
              <div>
                <Button
                  onClick={() => dispatch(removeFromCart({ id: item.id }))}
                  className=" text-white   rounded"
                >
                  <Icon Icons={"zarb"} />
                </Button>

              </div>
            </div> */}

            {/* <div className="w-full flex flex-col bg-pink-500 py-1 gap-6  ">
              <div className="w-full flex  justify-end">
                {item.SelectProduct?.Price && (
                  <P
                    dir="rtl"
                    className="text-[#032340] text-xl sm:text-2xl md:text-[1.9vw]"
                  >
                    {item.SelectProduct.Price} تومان
                  </P>
                )}
              </div>

              <div className="flex justify-end gap-4 sm:gap-9 items-center w-full flex-wrap">
                {item.SelectProduct.Offer ? (
                  <div className="bg-[#FA541C] rounded-[12px] text-white flex justify-center p-2 items-center w-[12%]">
                    <P className="text-sm sm:text-base">{item.SelectProduct.Offer}%</P>
                  </div>
                ) : null}

                {item.SelectProduct.Offer ? (
                  <strike className="text-[#ADADAD] line-through pt-1 text-lg sm:text-xl md:text-[1.9vw]">
                    120000
                  </strike>
                ) : (
                  <div className="w-full flex line-through justify-end items-end py-1 text-[#ed1c1cc5]">
                    <P className="text-xs sm:text-sm md:text-base">
                      این محصول تخفیفی ندارد
                    </P>
                  </div>
                )}
              </div>
            </div> */}
          </div>

        ))
      )}
    </div>
  )
}

export default ProductBuyM
