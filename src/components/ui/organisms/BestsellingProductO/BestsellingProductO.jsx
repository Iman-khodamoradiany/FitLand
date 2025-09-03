/* This code snippet is a React component named `BestsellingProductO` that is importing two components,
`ThirdItems` and `Twoitem`, from specific file paths. Inside the `BestsellingProductO` component, it
is rendering these imported components within a parent `<div>` element with specific styling
classes. The `ThirdItems` component is rendered within a `<div>` element that takes up 25% of the
width and is hidden for small screens, while the `Twoitem` component is rendered within a `<div>`
element that takes up 75% of the width. */
import ThirdItems from "../../molecules/BestsellingProductO/ThirdItems"
import Twoitem from "../../molecules/BestsellingProductO/Twoitem"

function BestsellingProductO() {
    return (
        <>
            <div className="w-[100%]    flex  flex-wrap  justify-center">
                <div className="  w-[25%] sm:flex justify-end items-end hidden ">
                    <ThirdItems />
                </div>
                <div className=" w-[75%] ">
                    <Twoitem />
                </div>



            </div>
        </>
    )
}
export default BestsellingProductO