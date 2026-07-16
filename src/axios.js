import axios from "axios";

axios.defaults.baseURL = "https://shoppingapplicationbe-1.onrender.com/"; // or your API base
axios.defaults.withCredentials = true;

export default axios;