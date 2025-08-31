import { useState } from "react";
import MultiRangeSlider from "multi-range-slider-react";
import './RangePrice.css'

function RangePrice({ min = 0, max = 5000000 }) {
    const [minValue, setMinValue] = useState(min);
    const [maxValue, setMaxValue] = useState(max);

    const handleInput = (e) => {
        setMinValue(e.minValue);
        setMaxValue(e.maxValue);
    };

    return (
        <MultiRangeSlider
            min={min}
            max={max}
            step={100000}
            minValue={minValue}
            maxValue={maxValue}
            onInput={handleInput}
            ruler={false}
            label={true}
            barLeftColor="#CBCBB"
            barInnerColor="#032340"
            barRightColor="#CBCBCB"
            className="custom-range"
            style={{ border: "none", boxShadow: "none", width: "100%" }}
        />
    );
}

export default RangePrice;
