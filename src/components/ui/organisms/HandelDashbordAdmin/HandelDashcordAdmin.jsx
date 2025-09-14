import InfoUser from "../InfoUser/InfoUser";
import Product_Management from "../Product_Management/Product_Management";

function HandelDashbordAdmin({ title }) {
    switch (title) {
        case 'InfoUser':
            return <InfoUser />
        case 'ProductManagement':
            return <Product_Management />
    }
}

export default HandelDashbordAdmin;