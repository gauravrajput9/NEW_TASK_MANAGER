import axios from "axios";

const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    withCredentials: true,
    headers: {
        "Content-Type": "application/json",
    },
});

export const createTask = async (taskData) => {
    try {
        const response = await axiosInstance.post(
            "/tasks/createTask",
            taskData
        );

        return response.data;
    } catch (error) {
        console.log("create task axios error", error);
        throw error;
    }
};

export const registerUser = async (userData) => {
    const response = await axiosInstance.post("/auth/register", userData);
    return response.data;
};

export const loginUser = async (credentials) => {
    const response = await axiosInstance.post("/auth/login", credentials);
    return response.data;
};

export const logoutUser = async () => {
    const response = await axiosInstance.post("/auth/logout");
    return response.data;
};

export const getCurrentUser = async () => {
    const response = await axiosInstance.get("/auth/me");
    return response.data.user;
};

export const getTasks = async (status) => {
    try {
        const res = await axiosInstance.get("/tasks/getTasks", {
            params: { status }
        })
        return res.data;
    } catch (error) {
        console.log("Get Tasks Error: ", error)
        throw error
    }
}

export const deleteTask = async (id) => {
    try {
        const res = await axiosInstance.delete(`/tasks/deleteTask/${id}`);
        return res.data;
    } catch (error) {
        console.log("delete task axios error: ");
        throw error
    }
}


export const completeTask = async (id) => {
    try {
        const res = await axiosInstance.patch(`/tasks/${id}/complete`);;
        return res.data;
    } catch (error) {
        console.log("complete task axios error: ");
        throw error
    }
}

export const getTaskById = async (id) => {
    try {
        const res = await axiosInstance.get("/tasks/getTaskById", {
            params: { id }
        })
        return res.data?.task
    } catch (error) {
        console.log(error)
        throw error
    }
}

export const updateTask = async (taskData) => {
  try {
    console.log(taskData)

    const res = await axiosInstance.post(
      "/tasks/updateTask",
      taskData
    );

    return res.data;
  } catch (error) {
    console.log("Update Task Axios Error: ", error);
    throw error;
  }
};

