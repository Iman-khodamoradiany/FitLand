import { useEffect } from "react"
import Breadcrumb from "../../molecules/Breadcrumb/Breadcrumb"
import FilterList from "../../molecules/FilterLIst/FilterList"
import SortingBar from "../../molecules/Sorting Bar/SortingBar"
function ProductsPage() {
    // useEffect(() => {
    //     const test = JSON.parse(localStorage.getItem('Products'))
    //     console.log(test)
    // },[])
 return (
        <div>
            <Breadcrumb />
            <div className="flex justify-between pl-3 items-start w-[85%] mx-auto mt-10 gap-5">
                <SortingBar />
                <FilterList />
            </div>
        </div>
    )
}
export default ProductsPage