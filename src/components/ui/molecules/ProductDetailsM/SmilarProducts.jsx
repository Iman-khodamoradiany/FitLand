import { ChildSmilar } from "./ChildSmilar"
import { useSelector } from "react-redux"
export function SmilarProducts({ Data }) {
    const data = useSelector(state => state.Products.Products)
    console.log(data)
    return (
        <>
            <div className="flex  w-[100%]  py-1  ">
                <ChildSmilar items={Data} />
            </div>

        </>
    )
}
export default SmilarProducts