import Button from "../../atoms/Button/Button";
import Icon from "../../atoms/Icon/Icon";
import P from "../../atoms/Text/P";
import InputPrice from "../InputPrice/InputPrice";
import RangePrice from "../RangePrice/RangePrice";
import SuperSimple from "../RangePrice/RangePrice";

function FilterPrice() {
    return (
        <div className="w-full">
            <Button className="flex justify-between items-center w-full">
                <Icon Icons={'BottomArrow'} />
                <P>قیمت</P>
            </Button>
            <div className="w-full flex justify-start items-center flex-col gap-3 mt-7 iman">
                <InputPrice title={'بیشترین'} />
                <InputPrice title={'کمترین'} />
                <RangePrice />
            </div>
        </div>
    )
}

export default FilterPrice