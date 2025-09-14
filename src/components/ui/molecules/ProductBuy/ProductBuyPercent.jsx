
import Button from '../../atoms/Button/Button'
import Icon from '../../atoms/Icon/Icon'
import Input from '../../atoms/Input/Input'
import P from '../../atoms/Text/P'
import { useSelector } from 'react-redux';
import { selectCartItems, selectTotalPrice } from '../../../../core/features/Selector/';
import { ToastContainer, toast } from "react-toastify"


function ProductBuyPercent() {


    const cart = useSelector(selectCartItems);
    const totalPrice = useSelector(selectTotalPrice);
    const shippingCost = 50000;
    const profitPercent = 0.5; 
    const profit = Math.round(totalPrice * profitPercent);

    function notify() {

        toast.success("کد تخفیف شما پس از بررسی تایید میشود....", {

            position: "top-left",
            autoClose: 800,
            hideProgressBar: true,
            closeOnClick: true,
            pauseOnHover: false,
            draggable: false,

            style: {
                background: "#194165",
                color: "#fff",
                fontSize: "1vw",
                fontWeight: "700",
                borderRadius: "12px",
                padding: "12px 18px",
                textAlign: "right",
            },
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 50 50">
                    <path d="M25 2C12.3 2 2 12.3 2 25s10.3 23 23 23 23-10.3 23-23S37.7 2 25 2zm0 2c11.6 0 21 9.4 21 21s-9.4 21-21 21S4 36.6 4 25 13.4 4 25 4zm9.99 10.99a1 1 0 0 0-.82.45L23.97 30.48l-7.29-6.77a1 1 0 1 0-1.36 1.47l9 8.35 11.51-16.96a1 1 0 0 0-1.84-.58z" />
                </svg>
            ),


        })
    }

    return (
        <div className=' w-full flex flex-col gap-3'>
            <div className='flex justify-center gap-5 items-center w-full'>
                <div className='flex flex-col justify-center items-center'>
                    <Icon Icons={"pardakht"} />
                    <P className="text-[0.9vw] text-[#D9D9D9]">پرداخت</P>
                </div>
                <Icon Icons={"range"} />
                <div className='flex flex-col justify-center items-center'>
                    <Icon Icons={"LOC"} />
                    <P className="text-[0.9vw] text-[#D9D9D9]">ثبت نشانی</P>
                </div>
                <Icon Icons={"range"} />
                <div className='flex flex-col justify-center items-center'>
                    <Icon Icons={"sabad"} />
                    <P className="text-[0.9vw] text-[#194165]">سبد خرید</P>
                </div>
            </div>

            <div className='flex flex-col rounded-[8px] border border-[#D9D9D9]'>
                <div dir='rtl' className="text-[#404040] gap-2 flex flex-col text-[1.2vw] w-full p-6">
                    <P>کد تخفیف</P>
                    <div className='flex gap-3 pt-1.5'>
                        <div className='w-[75%] border-2 rounded-[8px] border-[#D9D9D9]'>
                            <Input className="rounded-[6px] p-2.5 w-[100%]" />
                        </div>
                        <Button
                            onClick={notify}
                            className="w-[30%] flex gap-2 justify-center items-center border-[#194165] text-[#194165] border-2 rounded-xl">
                            <Icon Icons={"cec"} />
                            <P>ثبت</P>

                        </Button>

                        <ToastContainer />
                    </div>
                    <div className='w-[100%] h-[0.5px] mx-auto' />
                </div>

                <div className="justify-between gap-2 flex flex-col text-[1.2vw] w-full p-4 border-t-2 border-[#D9D9D9]">
                    <div className='w-full flex gap-5 flex-col'>

                        <div className='w-full text-[1.1vw] flex justify-between items-center'>
                            <P className="text-[#404040]">

                                {totalPrice}
                            </P>
                            قیمت کالا ها
                        </div>
                        <div className=' w-full text-[1.1vw] flex text-[#FA541C] justify-between items-center '>
                            <P >تومان

                                {profit}
                            </P>
                            <P >
                                سود شما از خرید
                            </P>

                        </div>
                        <div className=' border-b-2 border-[#CBCBCB] pb-3 w-full text-[1.1vw] flex  justify-between items-center '>
                            <P className="text-[#404040]">تومان

                                ۵۰.۰۰۰
                            </P>
                            <P className="text-[#404040]">
                                هزینه ارسال
                            </P>

                        </div>
                        <div className='  w-full text-[1.2vw] flex  justify-between items-center '>
                            <P className="text-[#404040]">تومان
                                {totalPrice + shippingCost}

                            </P>
                            <P className="text-[#404040]">
                                مبلغ قابل پرداخت
                            </P>

                        </div>
                        <div className=" bg-[#FA541C]  rounded-[8px] w-full py-2 flex justify-center items-center">
                            <Button

                                className="flex p-1 text-[white] text-[1.3vw] justify-center items-center gap-2"
                            >
                                تکمیل فرایند خرید
                                <Icon Icons={"go"} />
                            </Button>
                        </div>
                        <P className="text-[#404040] text-[1.1vw]">

                        </P>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProductBuyPercent;
