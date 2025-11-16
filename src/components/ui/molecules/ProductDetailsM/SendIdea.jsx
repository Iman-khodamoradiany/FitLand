
import Input from "../../atoms/Input/Input"
import { useDispatch } from "react-redux";
import { addIdea } from "../../../../core/features/IdeaSlice";
import { RatingStarDetails } from "./RatingStarDetails";
import { useState } from "react";
import Button from "../../atoms/Button/Button";
import P from "../../atoms/Text/P";
export function SendIdea() {
  const dispatch = useDispatch();
  const [form, setForm] = useState({ name: "", email: "", idea: "", star: 0 });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleStar = (value) => {
    setForm({ ...form, star: value });
  };

  const handleSubmit = () => {
    if (!form.name || !form.idea) return;

    dispatch(
      addIdea({
        user: form.name,
        img: "../public/Homepage/users.png",
        Idea: form.idea,
        star: form.star,
      })
    );

    setForm({ name: "", email: "", idea: "", star: 0 });
  };

  return (
    <div className="flex flex-col w-full  gap-6">
      <div dir="rtl" className="flex flex-col gap-3 dark:bg-[#2f2f2f] dark:rounded-md   py-1 w-full">
        <P className="text-[1.3vw] dark:text-[#a5a5a5]">نظرت رو برامون بنویس</P>
        <div className="w-full h-[1px] bg-[#D9D9D9]"></div>
        <P className="text-[#868686]">ایمیل شما نشان داده نمی‌شود.</P>
      </div>



      <div className="w-full flex  flex-col py-2  my-3  ">
        <div className=" flex flex-col gap-7" >
          <div dir="rtl" className="relative  w-[100%]">
            <Input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="peer w-full text-[#545353] border border-[#ADADAD] rounded-md px-3 pt-8  text-base  focus:ring-1 outline-none text-right"
            />
            <label

              htmlFor="name"
              className="absolute text-[#000306] dark:text-[#3fa9f5] right-2 top-2.5  px-1  text-base transition-all peer-placeholder-shown:top-5  peer-placeholder-shown:text-base peer-focus:top-[-8px] peer-focus:text-sm peer-focus:text-[#000306]:"
            >
              نام
            </label>
          </div>



          <div dir="rtl" className="relative  w-[100%]">
            <Input
              type="text"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="peer  w-full text-[#545353] border border-[#ADADAD] rounded-md px-3 pt-8  text-base  focus:ring-1 outline-none text-right"
            />
            <label
              htmlFor="email"
              className="absolute text-[#000306] dark:text-[#3fa9f5] right-2 top-2.5  px-1  text-base transition-all peer-placeholder-shown:top-5  peer-placeholder-shown:text-base peer-focus:top-[-8px] peer-focus:text-sm peer-focus:text-[#000306]:"
            >
              ایمیل

            </label>
          </div>


          <div dir="rtl" className="relative   w-[100%]">
            <Input
              type="text"
              name="idea"
              value={form.idea}
              onChange={handleChange}
              placeholder=" "
              className="peer w-full h-[140px] text-[#545353] border border-[#ADADAD] rounded-md px-4  pb-7 text-base  focus:ring-1 outline-none text-right"
            />
            <label

              htmlFor="idea"
              className="absolute text-[#000306] dark:text-[#3fa9f5] right-2 top-2.5  px-1  text-base transition-all peer-placeholder-shown:top-5  peer-placeholder-shown:text-base peer-focus:top-[-8px] peer-focus:text-sm peer-focus:text-[#000306]:"
            >
              نظر شما
            </label>
          </div>


        </div>
      </div>




      <div className="w-full flex justify-center gap-4">
        <div className="w-[50%]">
          <Button
            onClick={handleSubmit}
            className="w-full dark:bg-[#2f2f2f] dark:border-none dark:p-3 text-[#FA541C] border-2 p-2 rounded-[8px] border-[#FA541C]"
          >
            ثبت نظر و امتیاز
          </Button>
        </div>
        <div className="w-[50%] flex justify-evenly">
          <RatingStarDetails Ratint={form.star} onChange={handleStar} />
        </div>
      </div>
    </div>
  );
}
