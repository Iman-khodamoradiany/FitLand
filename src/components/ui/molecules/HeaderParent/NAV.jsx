import { Link } from "react-router-dom";

function Navbar({ list }) {
  return (
    <div className="flex gap-4">
      {list.map((item, index) => (
        <Link 
          key={index} 
          to={`/productpage/${encodeURIComponent(item.titel)}`} 
          className="hover:text-red-500"
        >
          {item.titel}
        </Link>
      ))}
    </div>
  );
}

export default Navbar;




