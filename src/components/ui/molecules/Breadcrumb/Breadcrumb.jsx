import { Link } from "react-router-dom";
import Icon from "../../atoms/Icon/Icon";
import P from "../../atoms/Text/P";
import { useLocation } from "react-router-dom";
import { list } from "postcss";

function Breadcrumb() {
    const loaction = useLocation();
    const loc = loaction.pathname.slice(0)
    console.log(loc);
    
    return (
        <div className="flex justify-start items-center gap-4 w-[85%] my-5 mx-auto" dir={'rtl'}>
            <div className="text-[#ADADAD]">
                <span>Pages</span>{loaction.pathname}{loaction.pathname == "/productpage" && ""}
            </div>
            <div>
                <Icon Icons={'LeftArrow'} />
            </div>
            <div className="text-[#ADADAD]">
                <div className="Text-left2" >{loc} {loaction.pathname == "/" && <>pro</>}</div>

            </div>
            <div>
                <Icon Icons={'LeftArrow'} />
            </div>
            <div className="text-[#242424]">
                <div className="Text-left2" >{loc} {loaction.pathname == "titel" && <>pro</>}</div>

            </div>
        </div>
    )
}

export default Breadcrumb;

