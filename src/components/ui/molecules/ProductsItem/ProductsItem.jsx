
import ProductsCard from "../ProductCard/ProductsCard";
import ProductsPageCard from "../ProductsPageCard/ProductsPageCard";
function ProductsItem({ items = [], id }) {
    console.log(items)
    return (
        <div className="grid grid-cols-[1fr_1fr_1fr] mt-3 my-7 gap-5 w-full" dir="rtl">
            {items.map((item) => (
                <ProductsPageCard item={item} />
            ))}
        </div>
    )
}

export default ProductsItem;