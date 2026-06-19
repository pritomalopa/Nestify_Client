import axios from 'axios';

// Uploads a File object to ImgBB and returns the hosted image URL.
export const uploadImageToImgBB = async (imageFile) => {
  const formData = new FormData();
  formData.append('image', imageFile);

  const imgbbUrl = `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMGBB_API_KEY}`;
  const { data } = await axios.post(imgbbUrl, formData);

  return data.data.url;
};
