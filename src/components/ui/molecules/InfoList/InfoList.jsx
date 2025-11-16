import { Link } from "react-router-dom";
import P from "../../atoms/Text/P";

function InfoList({ items, title }) {
    return (
        <div className="flex justify-end items-end flex-col gap-6">
            <P className="text-[1.2vw]">{title}</P>
            <ul
                className="list-disc pr-5 flex flex-col items-start space-y-3 text-[1.1vw] text-[#CBCBCB] leading-normal"
                dir="rtl"
            >
                {items.map((item, index) => (
                    <li key={index} className="marker:text-[#CBCBCB]">
                        <Link to={item.link}>
                            {item.title === "کفش فوتبال" ? (
                                <P className="font-light w-1/2">{item.title}</P>
                            ) : (
                                <P className="font-light flex justify-center items-center gap-2">{item.title}
                                {item.span&&
                                <span className="text-[#FA541C]"> {item.span}</span>}
                                </P>
                            )}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default InfoList;
