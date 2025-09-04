import ProductDetailsFirstLeft from "../../molecules/ProductDetailsM/ProductDetailsFirstLeft"
import ProductDetailsFirstRigth from "../../molecules/ProductDetailsM/ProductDetailsFirstRigth"
import ProductDetailsFirst from "../../molecules/ProductDetailsM/ProductDetailsFirstRigth"

function ProductDetailsO({ Data }) {
    console.log(Data);
    
    return (
        <>
            <div >

                <div className=" py-10 flex w-[100%] justify-center gap-4 items-center ">
                    <div  className=" w-[50%] bg-slate-500 flex justify-end items-end"> 
                        <ProductDetailsFirstLeft Data={Data}  />
                    </div>
                    <div className=" w-[50%] bg-slate-400" >
                        <ProductDetailsFirstRigth Data={Data}  />
                    </div>
                </div>


                <div>
                    
                </div>


            </div>
        </>
    )
}
export default ProductDetailsO