import React from 'react'
import P from '../../atoms/Text/P'
import { selectCartItems, selectTotalPrice } from '../../../../core/features/Selector/';
import Icon from '../../atoms/Icon/Icon';
import Button from '../../atoms/Button/Button'
import { useSelector } from 'react-redux';
function CalculatorItem() {
    
    const cart = useSelector(selectCartItems);
    const totalPrice = useSelector(selectTotalPrice);
    const shippingCost = 50000;
    const profitPercent = 0.5; 
    const profit = Math.round(totalPrice * profitPercent);
    return (
        <>
            <div className='w-full flex gap-5 flex-col'>

                <div className='w-full text-[1.1vw] flex justify-between items-center'>
                    <P className="text-[#404040] dark:text-[#a5a5a5]">

                        {totalPrice}
                    </P>
                    <P className="dark:text-[#a5a5a5] text-[#404040]">
                        قیمت کالا ها
                    </P>
                </div>
                <div className=' w-full text-[1.1vw] flex text-[#FA541C] justify-between items-center '>
                    <P className=" dark:text-[#3fa9f5]" >تومان

                        {profit}
                    </P>
                    <P className=" dark:text-[#3fa9f5]" >
                        سود شما از خرید
                    </P>

                </div>
                <div className=' border-b-2  border-[#CBCBCB] dark:border-[#266398] pb-3 w-full text-[1.1vw] flex  justify-between items-center '>
                    <P className="text-[#404040] dark:text-[#a5a5a5]">تومان

                        ۵۰.۰۰۰
                    </P>
                    <P className="text-[#404040] dark:text-[#a5a5a5]">
                        هزینه ارسال
                    </P>

                </div>
                <div className='  w-full text-[1.2vw] flex  justify-between items-center '>
                    <P className="text-[#404040] dark:text-[#a5a5a5]">تومان
                        {totalPrice + shippingCost}

                    </P>
                    <P className="text-[#404040] dark:text-[#a5a5a5]">
                        مبلغ قابل پرداخت
                    </P>

                </div>
                <div className=" bg-[#FA541C]  dark:bg-[#4a4a4a] rounded-[8px] w-full py-2 flex justify-center items-center">
                    <Button

                        className="flex p-1  text-[white]  text-[1.3vw] justify-center items-center gap-2"
                    >
                        <P className="dark:text-[#3fa9f5]">خرید</P>
                        <P>فرایند</P>
                        <P className="dark:text-[#3fa9f5]">تکمیل</P>

                        <Icon Icons={"go"}  />
                    </Button>
                </div>
                <P className="text-[#404040] text-[1.1vw]">

                </P>
            </div>
        </>
    )
}

export default CalculatorItem
