import { useEffect, useState } from "react"
import Breadcrumb from "../../molecules/Breadcrumb/Breadcrumb"
import FilterList from "../../molecules/FilterLIst/FilterList"
import ProductsItem from "../../molecules/ProductsItem/ProductsItem"
import { useDispatch, useSelector } from "react-redux"
import { fetchProducts } from "../../../../core/features/FilterProducts"
import SortingBar from "../../molecules/SortingBar/SortingBar"
import Pagination from "../../molecules/Pagination/Pagination"
import PenddingProducts from "../../molecules/PenddingProduct/PenddingProduct"
function ProductsPage() {
    const [currentItem, setCurrentItem] = useState();
    const data = useSelector(state => state.Products);
    console.log(data.Loding)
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
                    {data.Loding ? <PenddingProducts /> : <ProductsItem items={data.Products}/>}
                    <Pagination data={data.Products} setCurrentItems={setCurrentItem} ShowItem={9} />
                </div>
                <FilterList />
            </div>
        </div>
    )
}
export default ProductsPage