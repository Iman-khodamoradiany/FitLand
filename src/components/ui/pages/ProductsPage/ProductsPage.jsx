import { useEffect } from "react"
import Breadcrumb from "../../molecules/Breadcrumb/Breadcrumb"
import FilterList from "../../molecules/FilterLIst/FilterList"
import SortingBar from "../../molecules/Sorting Bar/SortingBar"
import ProductsItem from "../../molecules/ProductsItem/ProductsItem"
import { useDispatch, useSelector } from "react-redux"
import { fetchProducts } from "../../../../core/features/FilterProducts"
function ProductsPage() {
    const test = useSelector(state => state.Products)
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(fetchProducts())
    }, [])
    return (
        <div>
            <Breadcrumb />
            <div className="flex justify-between pl-3 items-start w-[85%] mx-auto mt-10 gap-5">
                <div className="w-full border py-3 flex justity-center items-center flex-col">
                    <SortingBar />
                    <ProductsItem />
                </div>
                <FilterList />
            </div>
        </div>
    )
}
export default ProductsPage