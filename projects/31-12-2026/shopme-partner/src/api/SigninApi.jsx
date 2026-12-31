import axios from "axios";
import { API, MOCK_API_KEY } from "../utils/constants";

export const SigninApi = async (payload) => {
  try {
    const response = await axios.get(
      `${API.SIGNIN}?email=${payload?.email}&password=${payload?.password}&role=2`,
      { headers: { "x-api-key": MOCK_API_KEY } },
    );

    if (response?.data?.data?.length) {
      return "success";
    }
  } catch (error) {
    console.log("Signin Error -->", error);
  }
};
