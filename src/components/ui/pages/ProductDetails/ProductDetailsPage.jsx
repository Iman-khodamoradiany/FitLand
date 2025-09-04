import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { fetchProducts } from "../../../../core/features/FilterProducts";
import ProductDetailsO from "../../organisms/ProductDetailsO/ProductDetailsO";
function ProductDetailsPage() {
    const { id } = useParams();
    const Data = useSelector(state => state.Products.Products)
    
    // console.log(Data);

    const FindHome = Data.find((item) => item.id == id);
    console.log(FindHome);
    
    return (
        <>
            <div className="w-[85%] mx-auto flex flex-col    bg-red-700">
                <ProductDetailsO  Data={FindHome}   />
            </div>
        </>
    )
}
export default ProductDetailsPage