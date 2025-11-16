/* This code snippet is a React component named `ProductDetailsO` that is responsible for displaying
details of a product. Here is a breakdown of what the code is doing: */
/* This code snippet is a React component named `ProductDetailsO` that displays details of a product.
Here is a breakdown of what the code is doing: */
import { useSelector } from "react-redux";
import P from "../../atoms/Text/P";
import { AboutProduct } from "../../molecules/ProductDetailsM/AboutProduct";
import ProductDetailsFirstLeft from "../../molecules/ProductDetailsM/ProductDetailsFirstLeft"
import ProductDetailsFirstRigth from "../../molecules/ProductDetailsM/ProductDetailsFirstRigth"
import { useState } from "react";
import SmilarProducts from "../../molecules/ProductDetailsM/SmilarProducts";
import { SendIdea } from "../../molecules/ProductDetailsM/SendIdea";
import { ShowIdea } from "../../molecules/ProductDetailsM/ShowIdea";
import OptionMolecules from "../../molecules/OptionMolecules/OptionMolecules";
import Button from "../../atoms/Button/Button";

function ProductDetailsO({ Data }) {

    const [Active, setActive] = useState(1)
    const data = useSelector(state => state.Products.Products)
    const filterProduct = data.filter(item => item.ViP == true || item.Offer !== undefined)
    const threeitem = [
        { id: 3, name: "نظرات " },
        { id: 2, name: "توضیحات " },
        { id: 1, name: "ویژگی های محصول" },
    ];



    return (
        <>
            <div >

                <div className=" py-10 flex w-[100%] justify-center gap-4 items-center ">
                    <div className=" w-[50%] h-[71vh]  flex justify-end  ">
                        <ProductDetailsFirstLeft Data={Data} />
                    </div>
                    <div className=" w-[50%]  " >
                        <ProductDetailsFirstRigth Data={Data} />
                    </div>
                </div>


                <div className=" py-10 flex flex-col w-[100%]   justify-center gap-9 items-center " >
                    <div className=" w-[100%] flex justify-end items-end     py-2  ">
                        {threeitem.map((item) => (
                            <div className=" flex  mx-2     ">

                                <div className={item.id === Active ? "no" : "yes  "} >
                                    <Button onClick={() => setActive(item.id)}>
                                        <p>{item.name}</p>
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <AboutProduct />

                    <div className="w-[100%]  dark:border-none dark:bg-[#2f2f2f]   border-2 rounded-[8px] border-[#CBCBCB] flex flex-col ">
                        <div dir="rtl" className=" w-[100%] text-[1.4vw] dark:text-[#a5a5a5]  text-[#000306] p-5 ">
                            <P>یکی از دلایلی که باعث شده نایک به انتخاب اول تمامی ورزشکار های دنیا تبدیل شود. تکنولوژی ها و ویژگی های پیشرفته ای است که نایکی در تولید کفش های خود از آن بهره میبرد. کـفـش هــا نایک علاوه بر داشتن تکنولوژی هایی مانند Nike Air, Zoomx, Nike React و … دارای برخی ویژگی ها مثل وزن سبک، انــعـطـاف پــذیــری بــالا، تـنـفس پذیری و قابلیت تهویه هوا، بازگشت انرژی و راحتی فوق العاده است که در ادامه به آنها میپردازیم.
                                اما توجه داشته باشید که تنها کفش های نایک اصل دارای چنین مشخصاتی هستند و کفش های کپی، های کپی، کوالی مستر و … فاقد هر گونه تکنولوژی و فناوری هستند و تنها ظاهر نمونه اورجینال کفش را تولید میکنند. اگر قصد خرید کفش نایک اصل را دارید یا مـیخـواهــیـد از اصل بودن کفش نایـک خود مطمئن شوید توصیه مــیکنیم مقاله تشخیص کفش نایک اصل را مطالعه کنید.</P>
                        </div>
                    </div>
                </div>



                <div className=" w-[100%]  flex gap-5 ">

                    <div className=" w-[35%] flex  py-2  ">
                        <SendIdea />
                    </div>
                    <div className=" w-[65%]flex justify-end items-end ">
                        <ShowIdea />
                    </div>
                </div>


                <div className="w-[100%] mx-auto py-12 ">
                    <P dir="rtl" className='text-[1.2vw] dark:text-[#e0e0e0]'>محصولات مرتبط</P>
                    <SmilarProducts
                        Data={filterProduct.slice(1, 6)}
                    />

                </div>



            </div>
            <div className="w-[100%] bg-[#F4FAFF] dark:bg-[#e0e0e0]  p-4  flex justify-center items-center  ">
                <OptionMolecules />
            </div>
        </>
    )
}
export default ProductDetailsO