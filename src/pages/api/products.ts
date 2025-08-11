import axios from 'axios';

export const fetchListings = async () => {
  const response = await axios.get('/api/listings');
  return response.data;
};

export const fetchListingById = async (id: string) => {
  const response = await axios.get(`/api/listings/${id}`);
  return response.data;
};

export const fetchFeaturedListings = async () => {
  const response = await axios.get('/api/listings?featured=true');
  return response.data;
};