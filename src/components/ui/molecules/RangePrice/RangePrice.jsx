import { useState, useEffect, useContext } from "react";
import { Range, getTrackBackground } from "react-range";
import "./RangePrice.css";

function RangePrice({ min = 0, max = 500000, PriceValue1 }) {


    const { minPriceValue, setMinPriceValue, maxPriceValue, setMaxPriceValue } = PriceValue1;
    const [value, setValue] = useState([minPriceValue, maxPriceValue]);

    useEffect(() => {
        setValue([minPriceValue, maxPriceValue]);
        console.log(minPriceValue)
        
    }, [minPriceValue, maxPriceValue ]);


    const handleChange = (values) => {
        setValue(values);
        setMinPriceValue(values[0]);
        setMaxPriceValue(values[1]);
    };

    return (
        <div className="w-[85%] mx-auto mt-7">
            <Range
                step={500}
                min={min}
                max={max}
                values={value}
                onChange={handleChange}
                renderTrack={({ props, children }) => (
                    <div
                        {...props}
                        style={{
                            ...props.style,
                            height: "6px",
                            width: "100%",
                            borderRadius: "10px",
                            background: getTrackBackground({
                                values: value,
                                colors: ["#ccc", "#032340", "#ccc"],
                                min: min,
                                max: max,
                            }),
                        }}
                    >
                        {children}
                    </div>
                )}
                renderThumb={({ props, index }) => (
                    <div
                        {...props}
                        role="slider"
                        className="relative group"
                        style={{
                            ...props.style,
                            height: "25px",
                            width: "25px",
                            backgroundColor: "#032340",
                            borderRadius: "50%",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                        }}
                    >
                        <span className="absolute -top-6 left-1/2 -translate-x-1/2 hidden group-focus:block text-xs font-bold text-[#032340]">
                            {Math.floor(value[index])}
                        </span>
                        <div
                            style={{
                                height: "13px",
                                width: "13px",
                                backgroundColor: "white",
                                borderRadius: "50%",
                            }}
                        />
                    </div>
                )}
            />
        </div>
    );
}

export default RangePrice;
