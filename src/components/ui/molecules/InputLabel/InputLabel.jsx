import Input from "../../atoms/Input/Input";

function InputLabel() {
    return (
        <div className="flex justify-start items-start flex-col">
            <label htmlFor="">نام و نام خانوادگی</label>
            <Input />
        </div>
    )
}

export default InputLabel