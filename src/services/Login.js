import axios from "axios";

const UserApi = axios.create({
    baseURL: "https://68b2e6c2c28940c9e69da7d4.mockapi.io/Products"
})

export default UserApi