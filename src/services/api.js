import axios from "axios";

// 🔹 Backend Base URL (React में .env से लेना बेहतर है)
const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:5000/api",
});

// ===================== 📌 Reviews APIs =====================

export const fetchReviews = async () => {
  const { data } = await API.get("/reviews");
  return data;
};

export const addReview = async (review) => {
  const { data } = await API.post("/reviews", review);
  return data;
};

export const deleteReview = async (id) => {
  const { data } = await API.delete(`/reviews/${id}`);
  return data;
};

export const updateReview = async (id, updatedReview) => {
  const { data } = await API.put(`/reviews/${id}`, updatedReview);
  return data;
};

// ===================== 🎡 Carousel APIs =====================

export const addToCarousel = async (id) => {
  const { data } = await API.post(`/carousel/${id}`);
  return data;
};

export const removeFromCarousel = async (id) => {
  const { data } = await API.delete(`/carousel/${id}`);
  return data;
};

export const fetchCarouselReviews = async () => {
  const { data } = await API.get("/carousel");
  return data;
};

// ===================== 🎥 Video Review APIs =====================

export const submitVideoReview = async (videoData) => {
  const { data } = await API.post("/videoreviews", videoData);
  return data;
};

export const fetchVideoReviews = async () => {
  const { data } = await API.get("/videoreviews");
  return data;
};

// ===================== 📋 Review Form Template APIs =====================

export const fetchTemplates = async () => {
  const { data } = await API.get("/templates");
  return data;
};

export const fetchTemplateById = async (id) => {
  const { data } = await API.get(`/templates/${id}`);
  return data;
};

export const createTemplate = async (template) => {
  const { data } = await API.post("/templates", template);
  return data;
};

export const updateTemplate = async (id, template) => {
  const { data } = await API.put(`/templates/${id}`, template);
  return data;
};

// ===================== 🤖 AI Review Generator =====================

export const generateAIReview = async (prompt) => {
  try {
    const response = await API.post("/generate-review", { prompt });

    const data = response.data?.data || {
      name: "AI Customer",
      rating: 5,
      review: "No review generated.",
      image: "https://source.unsplash.com/400x400/?jewelry",
    };

    return { data };
  } catch (error) {
    console.error("❌ Error fetching AI review:", error.message || error);
    return {
      data: {
        name: "AI Reviewer",
        rating: 5,
        review: "⚠️ Unable to generate review at the moment.",
        image: "https://source.unsplash.com/400x400/?sad-face",
      },
    };
  }
};
