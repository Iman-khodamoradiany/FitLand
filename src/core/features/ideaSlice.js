/* This code snippet is creating a Redux slice using the `createSlice` function from the
`@reduxjs/toolkit` package. */
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  ideas: [
    {
      id: 1,
      user: "رسول",
      img: "../public/Homepage/rasol.png",
      Idea: "بسیار ممنونم از اینکه این کفش خوب رو برامون گذاشتید. خییلییی خفنه",
      star: 4,
    },
    {
      id: 2,
      user: "مهسا",
      img: "../public/Homepage/mahsa.png",
      Idea: "خیلی راضی نبودم. جنسش خوب نبود.",
      star: 1,
    },
    {
      id: 3,
      user: "زهرا",
      img: "../public/Homepage/zahra.png",
      Idea: "سلام دقیقااندازه ی سایز پامون ســفـارش بدیم یـایـه شــماره کوچیـکـتـر؟چــون شــنیـدم این کفش‌ها به مرورجابــاز میکنن!",
      star: 3,
    },
  ],
};

const ideaSlice = createSlice({
  name: "idea",
  initialState,
  reducers: {
    addIdea: (state, action) => {
      state.ideas.push({
        id: Date.now(),
        ...action.payload,
      });
    },
  },
});

export const { addIdea } = ideaSlice.actions;
export default ideaSlice.reducer;

