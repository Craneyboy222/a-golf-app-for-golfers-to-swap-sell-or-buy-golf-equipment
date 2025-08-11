import React from 'react';
import { useUserContext } from '../context/UserContext';
import UserListings from '../components/UserListings';
import UserReviews from '../components/UserReviews';

const DashboardPage: React.FC = () => {
  const { user } = useUserContext();

  return (
    <div className=\