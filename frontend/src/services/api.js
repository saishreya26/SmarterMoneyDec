import axios from "axios";

// ✅ Create Axios instance
const API = axios.create({
  baseURL: "http://127.0.0.1:5000", // use 127.0.0.1 (matches Flask output)
});

// ✅ Attach JWT token automatically
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ✅ Content endpoints
export const getContent = (difficulty) => API.get(`/content?difficulty=${difficulty}`);
export const getContentById = (id) => API.get(`/content/${id}`);

// ✅ Progress endpoints
export const getUserProgress = () => API.get(`/progress`);
export const updateProgress = (completedItem) =>
  API.post(`/progress/update`, { completed: completedItem });

// ✅ Quiz endpoints
export const getQuiz = (topicId) => API.get(`/quiz/${topicId}`);
export const submitQuiz = (topicId, answers) =>
  API.post(`/quiz/${topicId}/submit`, { answers });

export const getQuizzesByDifficulty = (difficulty) =>
  API.get(`/quiz?difficulty=${difficulty}`);
