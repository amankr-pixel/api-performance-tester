import axios from "axios";

const BASE_URL = "http://localhost:8080/api";

export const testApi = async (data) => {
  const response = await axios.post(`${BASE_URL}/test-api`, data);
  return response.data;
};
