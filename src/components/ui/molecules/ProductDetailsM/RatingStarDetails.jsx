
import Icon from "../../atoms/Icon/Icon";
import { useState, useEffect } from "react";

export function RatingStarDetails({ Ratint = 0, onChange }) {
    const [rating, setRating] = useState(Ratint);

    useEffect(() => {
        setRating(Ratint);
    }, [Ratint]);

    const handleClick = (value) => {
        setRating(value);
        if (onChange) onChange(value);
    };

    return (
        <div className="flex cursor-pointer">
            {[1, 2, 3, 4, 5].map((star) => (
                
                <span
                    key={star}
                    onClick={() => handleClick(star)}
                    className={star <= rating ? "text-orange-500" : "text-gray-400"}
                >

                    <Icon Icons="Star" />
                </span>

            ))}
        </div>
    );
}

