/**
 * The `ProductDetailsPage` function retrieves product data from Redux state based on the ID parameter
 * and displays the product details using the `ProductDetailsO` organism component.
 */
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import ProductDetailsO from "../../organisms/ProductDetailsO/ProductDetailsO";
function ProductDetailsPage() {
    const Data = useSelector(state => state.Products.Products)

    const { id } = useParams();

    const FindHome = Data.find((item) => item.id == id);

    return (
        <>
            <div className="w-[85%] mx-auto flex flex-col   ">
                <ProductDetailsO Data={FindHome} />
            </div>
        </>
    )
}
export default ProductDetailsPage