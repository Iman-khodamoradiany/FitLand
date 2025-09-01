import { useEffect } from "react"
import Breadcrumb from "../../molecules/Breadcrumb/Breadcrumb"
import FilterList from "../../molecules/FilterLIst/FilterList"
import ProductsItem from "../../molecules/ProductsItem/ProductsItem"
import { useDispatch, useSelector } from "react-redux"
import { fetchProducts } from "../../../../core/features/FilterProducts"
import SortingBar from "../../molecules/SortingBar/SortingBar"
function ProductsPage() {
    const data = useSelector(state => state.Products.Products);
    console.log(data)
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(fetchProducts())

    }, [])
    return (
        <div>
            <Breadcrumb />
            <div className="flex justify-between pl-3 items-start w-[85%] mx-auto mt-10 gap-5">
                <div className="w-full py-1 flex justity-center items-center flex-col">
                    <SortingBar />
                    <ProductsItem items={data} />
                </div>
                <FilterList />
            </div>
        </div>
    )
}
export default ProductsPage