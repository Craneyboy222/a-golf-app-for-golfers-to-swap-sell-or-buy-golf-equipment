import React from 'react';
import { useQuery } from 'react-query';
import { fetchAnalyticsData } from '../../api/admin';
import { AnalyticsDashboard } from '../../components/AnalyticsDashboard';

const AdminAnalyticsPage: React.FC = () => {
  const { data, isLoading, error } = useQuery('analytics', fetchAnalyticsData);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading analytics data.</div>;

  return <AnalyticsDashboard data={data} />;
};

export default AdminAnalyticsPage;