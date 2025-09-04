import { SymboleList } from "../../../../core/array/Symbol";
import Img from "../../atoms/Img/Img";
import P from "../../atoms/Text/P";

function Symbol() {
    return (
        <div className="flex justify-center items-end flex-col gap-4">
            <div className="flex justify-center items-center gap-3">
                {SymboleList.map((item) => (
                    <Img src={item} />
                ))}
            </div>
            <div className="text-[1vw] text-center text-white w-full">
                <P>یک هفته ضمانت بازگشت ✍</P>
            </div>
        </div>
    )
}

export default Symbol;