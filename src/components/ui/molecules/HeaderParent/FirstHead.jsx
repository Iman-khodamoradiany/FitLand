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
import Img from "../../atoms/Img/Img"
import UserApi from "../../../../services/Login";
import Button from "../../atoms/Button/Button"
function FirstHead() {

  const cartItems = useSelector(state => state.cart.cart)
  const dispatch = useDispatch();
  const [Value, setValue] = useState();
  const [FindUser, setFindUser] = useState();

  const [isDarkMode, setIsDarkMode] = useState(() => {

    const savedMode = localStorage.getItem('darkMode');
    return savedMode ? JSON.parse(savedMode) : false;
  });

  useEffect(() => {
    document.body.classList.toggle('dark', isDarkMode);
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
  }, [isDarkMode]);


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

        <div className="w-[100%] justify-center gap-1 font-semibold text-[#404040] items-center flex  py-2   px-2 ">


          <div className="w-full flex flex-col md:flex-row  justify-between py-4 md:py-8   items-center gap-4 md:gap-0">
            <div className="flex w-full md:w-[20%]    gap-3 justify-between md:items-center md:justify-center">

              <Link to={"/ProductBuy"}
                className=" flex mb-4 translate-y-[-1%]  flex-col  "
              >

                <div className=" flex justify-center items-center pt-1 text-[0.5vw] dark:bg-[#3fa9f5]  bg-[#032340] text-[white]  w-[17px] h-[17px] rounded-full translate-y-[80%]">

                  {cartItems.length}
                </div>
                <Icon Icons={"fitland"} />

              </Link>
              <Link to={FindUser ? `${FindUser.role}` : '/login'} className={`w-2/3   gap-1 line-clamp-2 font-semibold dark:text-[#E0E0E0]  items-center flex shadow-xl rounded-[10px] dark:bg-[#3D3D3D] h-[60px]  px-7 `}>
                {FindUser ?
                  <p className="text-right">{FindUser.UserName}</p> :
                  <div className="w-full  justify-center items-center flex">
                    <Icon Icons={"user"} />
                    <P>ورود</P>
                    <div className="w-[1px] bg-[#404040] h-[15px]" />
                    <P>ثبت نام</P>
                  </div>
                }
              </Link>
            </div>


            <Button onClick={() => setIsDarkMode(prevMode => !prevMode)}>

              {isDarkMode ? (
                <Img src={"../public/HomePage/sun3.png"} />
              ) : <Img src={"../public/HomePage/mah.png"} />}
            </Button>


            <div dir="rtl" className="flex gap-2 dark:bg-[#3D3D3D]  outline-none w-full md:w-[60%] p-2 md:p-3.5 dark:border-[#3D3D3D]  border-2 rounded-[16px] border-[#CBCBCB]">
              <Icon Icons={"search"} />
              <Input
                onChange={(e) => InputHandler(e)}
                placeholder="جستجو"
                className="placeholder:text-sm md:placeholder:text-[1.2vw] dark:bg-[#3D3D3D]    placeholder:font-semibold outline-none w-full"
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