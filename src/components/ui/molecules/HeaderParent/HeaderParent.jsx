/* This code snippet is a React component named `HeaderParent`. It imports two components, `FirstHead`
and `HeaderChild`, from separate files using the `import` statements. Inside the `HeaderParent`
component, it returns JSX elements that include the `FirstHead` and `HeaderChild` components within
`<div>` elements. The `HeaderParent` component is then exported as the default export from this
file. */
import FirstHead from "./FirstHead"
import HeaderChild from "./HeaderChild"
function HeaderParent() {
    return (
        <>
            <div className="  flex flex-col w-full ">
                <div >
                    <FirstHead />
                </div>

                <div  >
                    <HeaderChild />
                </div>
            </div>
        </>
    )
}
export default HeaderParent