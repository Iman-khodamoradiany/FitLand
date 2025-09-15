import InfoUser from "../InfoUser/InfoUser";
import Product_Management from "../Product_Management/Product_Management";
import UsersAdmin from "../UsersAdmin/UsersAdmin";

function HandelDashbordAdmin({ title }) {
    console.log(title)
    switch (title) {
        case 'InfoUser':
            return <InfoUser />
        case 'ProductManagement':
            return <Product_Management />
        case 'UsersAdmin':
            return <UsersAdmin />
    }
}

export default HandelDashbordAdmin;