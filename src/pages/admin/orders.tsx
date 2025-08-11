import React from 'react';
import { useQuery } from 'react-query';
import { fetchAdminOrders } from '../../api/admin';
import { AdminOrderCard } from '../../components/AdminOrderCard';

const AdminOrdersPage: React.FC = () => {
  const { data: orders, isLoading, error } = useQuery('adminOrders', fetchAdminOrders);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading orders.</div>;

  return (
    <div className=\