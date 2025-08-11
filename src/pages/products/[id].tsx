import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchListingById } from '../api/products';
import LoadingSpinner from '../components/LoadingSpinner';
import ListingDetails from '../components/ListingDetails';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadListing = async () => {
      try {
        const data = await fetchListingById(id);
        setListing(data);
      } catch (err) {
        setError('Failed to load product details.');
      } finally {
        setLoading(false);
      }
    };
    loadListing();
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (error) return <div>{error}</div>;

  return (
    <div className=\