import axios from "axios";

axios.defaults.baseURL = "https://newgroceryserver.onrender.com"; // or your API base
axios.defaults.withCredentials = true;

export default axios;