/* This code snippet is a React component named `NewestProductMolecules`. Here's a breakdown of what it
does: */

import { NewestProductjs } from "../../../core/array/NewestProductjs";
import Img from "../atoms/Img/Img";


function NewestProductMolecules() {
  return (
    <>
      <div className="w-full flex flex-wrap  justify-evenly gap-1 ">
        {NewestProductjs.map((item, index) => (
          <div
            key={index}
            className="flex flex-col w-[90%]   md:w-[45%] rounded-2xl "
          >
            <div className="flex flex-col justify-end items-end w-full">
              <Img src={item.img1} className="w-full" />
              <Img src={item.img} className="w-full" />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default NewestProductMolecules;
