import React from 'react';
import { useQuery } from 'react-query';
import { fetchAdminListings } from '../../api/admin';
import { AdminListingCard } from '../../components/AdminListingCard';

const AdminProductsPage: React.FC = () => {
  const { data: listings, isLoading, error } = useQuery('adminListings', fetchAdminListings);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading listings.</div>;

  return (
    <div className=\