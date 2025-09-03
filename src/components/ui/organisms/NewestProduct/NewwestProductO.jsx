/* This code snippet is a JavaScript React component named `NewwestProductO`. */
import NewestProductMolecules from "../../molecules/NewestProductMolecules"
import ThreeItems from "./ThreeItems"

function NewwestProductO() {
    return (
        <>
            <div className="w-[100%]    flex  flex-wrap  justify-center">
                <div className="  w-[25%] sm:flex justify-end items-end hidden ">
                    <ThreeItems />
                </div>
                <div className=" w-[75%] ">
                    <NewestProductMolecules />
                </div>



            </div>
        </>
    )
}
export default NewwestProductO