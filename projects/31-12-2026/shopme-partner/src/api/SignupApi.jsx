import axios from "axios";
import { API, MOCK_API_KEY } from "../utils/constants";

const checkExistingUser = async (email) => {
  try {
    const response = await axios.get(
      `${API.CHECK_EXISTING_USER}?email=${email}&role=2`,
      {
        headers: { "x-api-key": MOCK_API_KEY },
      },
    );

    return (
      !!response?.data?.data[0]?.email && response?.data?.data[0]?.role === 2
    );
  } catch (error) {
    console.log("Existing user check error --->", error);
  }
};

export const SignupApi = async (payload) => {
  const isUserExists = await checkExistingUser(payload?.email);

  if (isUserExists) {
    alert("A partner is already registered with this email.");
    return;
  }

  try {
    const response = await axios.post(API.SIGNUP, payload, {
      headers: { "x-api-key": MOCK_API_KEY },
    });

    if (response?.status === 201) {
      return "success";
    }
  } catch (error) {
    console.log("Signup Error -->", error);
  }
};
