import React from 'react';
import { useQuery } from 'react-query';
import { fetchUsers } from '../../api/admin';
import { UserCard } from '../../components/UserCard';

const AdminUsersPage: React.FC = () => {
  const { data: users, isLoading, error } = useQuery('adminUsers', fetchUsers);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading users.</div>;

  return (
    <div className=\