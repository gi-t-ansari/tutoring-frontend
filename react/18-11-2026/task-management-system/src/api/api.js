import axios from "axios";

export const getAllTasks = async (setAllTasks) => {
  try {
    const response = await axios.get("https://api.mockapi.com/tasks", {
      headers: { "x-api-key": "0d834aaae802438b800d9587db192462" },
    });

    setAllTasks(response?.data?.data);
  } catch (err) {
    console.log("Something went wrong -->", err);
  }
};

export const addTask = async (payload, setAllTasks) => {
  try {
    const response = await axios.post(
      "https://api.mockapi.com/tasks",
      payload,
      {
        headers: { "x-api-key": "0d834aaae802438b800d9587db192462" },
      },
    );

    if (response?.status === 201) {
      getAllTasks(setAllTasks);
    }
  } catch (err) {
    console.log("Something went wrong -->", err);
  }
};

export const deleteTask = async (id, setAllTasks) => {
  try {
    const response = await axios.delete(`https://api.mockapi.com/tasks/${id}`, {
      headers: { "x-api-key": "0d834aaae802438b800d9587db192462" },
    });

    if (response?.status === 200) {
      getAllTasks(setAllTasks);
    }
  } catch (err) {
    console.log("Something went wrong -->", err);
  }
};

export const updateTask = async (id, payload, setAllTasks) => {
  try {
    const response = await axios.patch(
      `https://api.mockapi.com/tasks/${id}`,
      payload,
      { headers: { "x-api-key": "0d834aaae802438b800d9587db192462" } },
    );

    if (response?.status === 200) {
      getAllTasks(setAllTasks);
    }
  } catch (err) {
    console.log("Something went wrong -->", err);
  }
};
