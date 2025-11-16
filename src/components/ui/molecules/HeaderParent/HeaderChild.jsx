/**
 * The `HeaderChild` function in this JavaScript React component renders a header section with
 * different categories and icons.
 * @returns The `HeaderChild` component is being returned. It consists of a JSX structure with two main
 * sections: one for displaying bestselling, special discount, and newest products with corresponding
 * icons, and another section for displaying categories like shakers, sport accessories, children's
 * items, women's items, and men's items.
 */
import { Link } from "react-router-dom"
import Icon from "../../atoms/Icon/Icon"
import P from "../../atoms/Text/P"
import Navbar from "../Navbar"
import { list } from "../../../../core/array/listHeader"
function HeaderChild() {


  return (
    <>
      <div className=" dark:bg-[#3D3D3D] dark:text-[#E0E0E0] w-[100%] hidden flex-col md:flex-row  md:flex rounded-[20px] justify-between items-center mx-auto">

        <div className="w-full md:w-[50%]  justify-center items-center  gap-6 md:gap-[75px] flex ">
          <div className="flex justify-center font-semibold   items-center">
            <Link to={"/productpage"}>

              <P>پرفروش ترین ها</P>
            </Link>
            <Icon Icons={"bestselling"} />
          </div>

          <div className="flex justify-center font-semibold  items-center">
            <Link to={"/productpage"}>

              <P>تخفیفات ویژه</P>
            </Link>
            <Icon Icons={"bestdiscount"} />
          </div>

          <div className="flex justify-center font-semibold  items-center">
            <Link to={"/productpage"}>
              <P>جدید ترین محصولات</P>

            </Link>
            <Icon Icons={"vv"} />
          </div>
        </div>

        <div className="w-full md:w-[55%]  mx-6  justify-center md:justify-end items-center gap-4 md:gap-[55px] flex ">
          <Navbar list={list} type={true} className={" md:w-full  font-semibold    mx-6 p-4 justify-center md:justify-end items-center gap-4 md:gap-[55px] flex"} />
        </div>
      </div>
    </>
  )
}

export default HeaderChild