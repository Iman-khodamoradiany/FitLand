import { Link } from "react-router-dom";
import Icon from "../../atoms/Icon/Icon";
import P from "../../atoms/Text/P";

function Breadcrumb(){
    return(
        <div className="flex justify-start items-center gap-4 w-[85%] my-5 mx-auto" dir={'rtl'}>
            <div className="text-[#ADADAD]">
                <Link to={'زنانه'}>زنانه</Link>
            </div>
            <div>
                <Icon  Icons={'LeftArrow'} />
            </div>
            <div className="text-[#ADADAD]">
                <Link to={'لباس زنانه'}>لباس زنانه</Link>
            </div>
            <div>
                <Icon Icons={'LeftArrow'}/>
            </div>
            <div className="text-[#242424]">
                <Link to={'تیشرت زنانه'}>تیشرت زنانه</Link>
            </div>
        </div>
    )
}

export default Breadcrumb;