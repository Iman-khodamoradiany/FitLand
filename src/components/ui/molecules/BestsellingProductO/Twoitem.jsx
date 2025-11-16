/* This code snippet is a React component named `Twoitem`. */
import { NewestProductjs } from "../../../../core/array/NewestProductjs";
import Img from "../../atoms/Img/Img";

function Twoitem() {
    return (
        <>
            <div className="w-full flex flex-wrap  justify-evenly gap-1 ">
                {NewestProductjs.map((item, index) => (
                    <div
                        key={index}
                        className="flex flex-col w-[90%]   md:w-[45%] rounded-2xl "
                    >
                        <div className="flex flex-col justify-end items-end w-full">
                            <Img src={item.image} className="w-full" />
                            <Img src={item.image1} className="w-full" />
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}
      

export default Twoitem