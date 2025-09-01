import { useState } from "react";
import RangeSlider from "react-range-slider-input";
import "react-range-slider-input/dist/style.css";

function RangePrice({ min = 0, max = 5000000 }) {
    const [value, setValue] = useState([min, max]);

    return (
        <div className="w-full mx-auto mt-7">
            <RangeSlider />
        </div>
    );
}

export default RangePrice;
