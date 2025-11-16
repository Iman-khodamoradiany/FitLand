import { ToPersianNumber } from "topersiannumber"

function PersianNumber({Number}){
    const PerSianNumber = ToPersianNumber(Number)
    return(
        <span>{PerSianNumber}</span>
    )
}

export default PersianNumber;