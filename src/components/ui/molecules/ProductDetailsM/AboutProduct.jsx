/**
 * The function `AboutProduct` in JavaScript React renders information about a product's material, sole
 * material, sole features, and insole features.
 * @returns The `AboutProduct` component is being returned. It consists of a div with multiple nested
 * div elements containing information about the product such as material, sole material, sole
 * features, and insole features. Each section is structured with ordered lists and paragraphs
 * displaying the relevant details.
 */
import P from "../../atoms/Text/P"
export function AboutProduct() {
    return (
        <>
            <div className="w-[100%]   border-2 rounded-[8px] dark:border-none dark:bg-[#2f2f2f] border-[#CBCBCB] dark:border-[#194165] dark:border-b flex flex-col ">

                <div dir="rtl" className="w-full flex flex-col   shadow  p-3">

                    <div className=" w-[100%] text-[#000000] dark:text-[#a5a5a5]  py-5 border-b-2 border-[#CBCBCB] dark:border-[#194165]  dark:border-b  text-[1.3vw]  flex justify-start gap-[100px] px-9  ">
                        <ol className=" list-disc  " >
                            <li >جنس</li>
                        </ol>
                        <P>چرم مصنوعی</P>
                    </div>

                    <div className=" w-[100%] text-[#000000] dark:text-[#a5a5a5]   py-7 border-b-2 border-[#CBCBCB] dark:border-[#194165]  dark:border-b  text-[1.3vw]  flex justify-start gap-[65px] px-9  ">
                        <ol className=" list-disc " >
                            <li >جنس زیره</li>
                        </ol>
                        <P>ترموپلاستیک پلی اورتان (TPU) </P>
                    </div>

                    <div className=" w-[100%] text-[#000000] dark:text-[#a5a5a5]   py-4 border-b-2 border-[#CBCBCB] dark:border-[#194165]  dark:border-b  text-[1.3vw]  flex justify-start gap-[60px] px-7 ">
                        <ol className=" list-disc  pr-2 " >
                            <li > ویژگی‌ ها زیره</li>
                        </ol>
                        <ol className=" list-disc  " >
                            <li > انعطاف پذیر</li>
                            <li>
                                قابلیت ارتجاعی
                            </li>
                            <li>کاهش فشار وارده</li>
                            <li>مقاوم در برابر سایش</li>
                        </ol>
                    </div>

                    <div className=" w-[100%] text-[#000000] dark:text-[#a5a5a5]   py-7   text-[1.3vw]  flex justify-start gap-[15px] px-9  ">
                        <ol className=" list-disc " >
                            <li > ویژگی کفی کفش</li>
                        </ol>
                        <P>طبی قابل تعویض </P>
                    </div>
                </div>


            </div>
        </>
    )
}