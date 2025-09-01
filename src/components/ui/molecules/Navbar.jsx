import { Link } from "react-router-dom";

function Navbar({ list , type = false  , ...props}) {
    return (
        <ul {...props}>
            {type ? 
            list.map((item) => (
                <li>
                    <Link to={item.link}>{item.titel}</Link>
                </li>
            )) : 
            list.map((item) => (
                <li>{item.titel}</li>
            ))}
        </ul>
    )
}
export default Navbar