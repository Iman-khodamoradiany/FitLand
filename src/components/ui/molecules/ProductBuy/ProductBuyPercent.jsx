import Button from '../../atoms/Button/Button'
import Icon from '../../atoms/Icon/Icon'
import Input from '../../atoms/Input/Input'
import P from '../../atoms/Text/P'

function ProductBuyPercent() {
    return (
        <>
            <div className=' w-full  flex flex-col gap-3  ' >
                <div className=' flex  justify-center gap-5  items-center w-full '>

                    <div className=' flex flex-col justify-center items-center' >
                        <Icon
                            Icons={"pardakht"}
                        />
                        <P
                            className="text-[0.9vw] text-[#D9D9D9]">
                            پرداخت
                        </P>
                    </div>
                    <Icon Icons={"range"} />

                    <div className=' flex flex-col justify-center items-center' >
                        <Icon
                            Icons={"LOC"}
                        />
                        <P
                            className="text-[0.9vw] text-[#D9D9D9]">
                            ثبت نشانی
                        </P>
                    </div>

                    <Icon Icons={"range"} />
                    <div className=' flex flex-col justify-center items-center' >

                        <Icon
                            Icons={"sabad"}
                        />
                        <P
                            className="text-[0.9vw] text-[#194165]">
                            سبد خرید
                        </P>
                    </div>
                </div>




                <div className='  flex flex-col  rounded-[8px] border border-[#D9D9D9]'>
                    <div
                        dir='rtl'
                        className=" text-[#404040]  gap-2 flex flex-col text-[1.2vw] w-full  p-6">
                        <P>کد تخفیف</P>
                        <div className=' flex gap-3 pt-1.5 ' >
                            <div
                                className='w-[75%] border-2 rounded-[8px] border-[#D9D9D9] '
                            >

                                <Input
                                    className=" rounded-[6px]  p-2.5 w-[100%]"
                                />
                            </div>

                            <Button
                                className=" w-[30%] flex gap-2 justify-center items-center  border-[#194165] text-[#194165] border-2 rounded-xl"
                            >
                                <Icon Icons={"cec"} />
                                <P>ثبت</P>
                            </Button>

                        </div>
                        <div
                            className=' w-[100%]  h-[0.5px] mx-auto '> </div>
                    </div>
                    <div className="  justify-between    gap-2 flex flex-col text-[1.2vw] w-full  p-4 border-t-2 border-[#D9D9D9]">
                        <div className='  w-full flex gap-5 flex-col  '>
                            <div className=' w-full text-[1.1vw] flex justify-between items-center  '>
                                <P className="text-[#404040]">تومان
                                    ۲۴۰.۰۰۰
                                </P>
                                <P className="text-[#404040]">
                                    قیمت کالا ها
                                </P>

                            </div>
                            <div className=' w-full text-[1.1vw] flex text-[#FA541C] justify-between items-center '>
                                <P >تومان

                                    ۲۰.۰۰۰
                                </P>
                                <P >
                                    سود شما از خرید
                                </P>

                            </div>
                            <div className=' border-b-2 border-[#CBCBCB] pb-3 w-full text-[1.1vw] flex  justify-between items-center '>
                                <P className="text-[#404040]">تومان
                                    ۲۴۰.۰۰۰
                                </P>
                                <P className="text-[#404040]">
                                    هزینه ارسال
                                </P>

                            </div>
                            <div className='  w-full text-[1.2vw] flex  justify-between items-center '>
                                <P className="text-[#404040]">تومان
                                    ۲۴۰.۰۰۰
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
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ProductBuyPercent
