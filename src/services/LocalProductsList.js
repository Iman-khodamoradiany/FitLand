import api from "./GetApi";

async function SetApiToLocal() {
    await api.get('/Product').then(res => localStorage.setItem('Product' , JSON.stringify(res)));
}

export default SetApiToLocal;