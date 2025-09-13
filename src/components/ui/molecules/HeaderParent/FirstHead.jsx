/* The code you provided is a React functional component named `FirstHead`. This component is defining
the structure of a header section for a web application. Here's a breakdown of what the component is
doing: */
import { useSelector } from "react-redux"
import Input from "../../atoms/Input/Input"
import Icon from "../../atoms/Icon/Icon"
import P from "../../atoms/Text/P"
import { useDispatch } from "react-redux"
import { useEffect, useState } from "react";
import { ProductsSearch, RemoveFilter } from "../../../../core/features/FilterProducts";
import { Link } from "react-router-dom";
import { useAthu } from "../../../../context/AuthProvider";
import UserApi from "../../../../services/Login";

function FirstHead() {
  const cartItems = useSelector(state => state.cart.cart)
  const dispatch = useDispatch();
  const [Value, setValue] = useState();
  const [FindUser, setFindUser] = useState();

  useEffect(() => {
    const GetAllUser = async () => {
      const response = await UserApi.get('/LoginUser');
      console.log(localStorage.getItem('site'))
      const Find = response.data.find(item => item.token == JSON.parse(localStorage.getItem('site')).token)
      setFindUser(Find)
    }
    GetAllUser();
  }, [])
  const InputHandler = (e) => {
    const Values = e.target.value;
    setValue(Values);

    if (Values.length >= 3) {
      dispatch(ProductsSearch(Values));
    } else {
      dispatch(RemoveFilter());
    }
  }


  return (




    <div className="w-full flex flex-col md:flex-row  justify-between   items-center gap-4 md:gap-0">
      <div className="flex w-full md:w-[100%] gap-3 justify-between md:justify-start">

        <div className="w-[100%] justify-center gap-1 font-semibold text-[#404040] items-center flex  py-2 bg-white px-2 ">


          <div className="w-full flex flex-col md:flex-row  justify-between py-4 md:py-8   items-center gap-4 md:gap-0">
            <div className="flex w-full md:w-[20%] gap-3 justify-between md:justify-start">

              <Link to={"/ProductBuy"}
                className=" flex justify-start items-start translate-y-[-1%]  flex-col  "
              >

                <div className=" flex justify-center items-center pt-1 text-[0.7vw]  bg-[#032340] text-[white]  w-[16px] h-[16px] rounded-full translate-y-[80%]">

                  {cartItems.length}
                </div>
                <Icon Icons={"fitland"} />

              </Link>
              <Link to={FindUser ? `${FindUser.role}` : '/login'} className={`w-2/3  gap-1 line-clamp-2 font-semibold text-[#404040] items-center flex shadow-xl rounded-[10px] bg-white px-2 py-1`}>
                {FindUser ?
                  <p className="text-right">{FindUser.UserName}</p> :
                  <div className="w-full justify-center items-center flex">
                    <Icon Icons={"user"} />
                    <P>ورود</P>
                    <div className="w-[1px] bg-[#404040] h-[15px]" />
                    <P>ثبت نام</P>
                  </div>
                }
              </Link>
            </div>

            <div dir="rtl" className="flex gap-2 outline-none w-full md:w-[60%] p-2 md:p-3 bg-[#F9F9F9] border-2 rounded-[16px] border-[#CBCBCB]">
              <Icon Icons={"search"} />
              <Input
                onChange={(e) => InputHandler(e)}
                placeholder="جستجو"
                className="placeholder:text-sm md:placeholder:text-[1.2vw] bg-[#F9F9F9] placeholder:font-semibold outline-none w-full"
              />
            </div>


            <Link to={"/"}

              className="text-[#868686] w-full md:w-[15%] flex flex-col items-end justify-end text-xs md:text-[0.8vw]">


              <Icon Icons={"fit"} />
              <P>فروشگاه لوازم ورزشی فیت‌لند</P>

            </Link>
          </div>
        </div>
      </div>
    </div>



  )
}


export default FirstHead