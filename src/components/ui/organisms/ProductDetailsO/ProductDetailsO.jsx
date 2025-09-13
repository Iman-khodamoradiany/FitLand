import { useSelector } from "react-redux";
import P from "../../atoms/Text/P";
import { AboutProduct } from "../../molecules/ProductDetailsM/AboutProduct";
import ProductDetailsFirstLeft from "../../molecules/ProductDetailsM/ProductDetailsFirstLeft"
import ProductDetailsFirstRigth from "../../molecules/ProductDetailsM/ProductDetailsFirstRigth"
import { useState } from "react";
import SmilarProducts from "../../molecules/ProductDetailsM/SmilarProducts";
import { Send } from "lucide-react";
import { SendIdea } from "../../molecules/ProductDetailsM/SendIdea";
import { ShowIdea } from "../../molecules/ProductDetailsM/ShowIdea";
import OptionMolecules from "../../molecules/OptionMolecules/OptionMolecules";
function ProductDetailsO({ Data }) {

    console.log(Data);
    const threeitem = [
        { id: 3, name: "نظرات " },
        { id: 2, name: "توضیحات " },
        { id: 1, name: "ویژگی های محصول" },
    ]
    const [Active, setActive] = useState(1)
    const data = useSelector(state => state.Products.Products)
    const filterProduct = data.filter(item => item.ViP == true || item.Offer !== undefined)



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


                <div className=" py-10 flex flex-col w-[100%]  justify-center gap-9 items-center " >
                    <div className=" w-[100%] flex justify-end items-end    py-2  ">
                        {threeitem.map((item) => (
                            <div className=" flex  mx-2    ">

                                <div className={item.id === Active ? "no" : "yes"} >
                                    <button onClick={() => setActive(item.id)}>
                                        <p>{item.name}</p>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <AboutProduct />

                    <div className="w-[100%]    border-2 rounded-[8px] border-[#CBCBCB] flex flex-col ">
                        <div dir="rtl" className=" w-[100%] text-[1.4vw]  text-[#000306] p-5 ">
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
                    <P dir="rtl" className='text-[1.2vw]'>محصولات مرتبط</P>
                    <SmilarProducts
                        Data={filterProduct.slice(1, 6)}
                    />

                </div>



            </div>
            <div className="w-[100%] bg-[#F4FAFF]  p-4  flex justify-center items-center  ">
                <OptionMolecules />
            </div>
        </>
    )
}
export default ProductDetailsO