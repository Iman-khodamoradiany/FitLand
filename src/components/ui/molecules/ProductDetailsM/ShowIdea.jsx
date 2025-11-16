import P from "../../atoms/Text/P"
import { useSelector } from "react-redux";
import Img from '../../atoms/Img/Img'
import { RatingStarDetails } from "./RatingStarDetails";
export function ShowIdea() {
  const ideas = useSelector((state) => state.idea.ideas);

  return (
    <div className="flex flex-col w-full gap-2 py-2 max-h-[500px] overflow-auto">
      {ideas.map((item) => (
        <div
          key={item.id}
          dir="rtl"
          className="border-2 dark:bg-[#2f2f2f] dark:text-[#e0e0e0] dark:border-none text-[1.1vw] rounded-[8px] py-2 p-3 flex flex-col w-full"
        >
          <div className="flex justify-between items-center">
            <div className="flex justify-center gap-3 items-center">
              <Img className="w-[50px] h-[50px] object-cover   rounded-full" src={item.img} alt={item.user} />
              <span>{item.user}</span>
            </div>
            <div dir="ltr" className="text-[#FF991F]">
              <RatingStarDetails Ratint={item.star} />
            </div>
          </div>

          <div className="py-4 pr-[60px] m-3 w-full max-h-[150px] overflow-auto">
            <P>{item.Idea}</P>
          </div>
        </div>
      ))}
    </div>
  );
}
