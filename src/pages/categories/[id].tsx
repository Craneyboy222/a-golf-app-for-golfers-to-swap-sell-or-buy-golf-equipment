import React from 'react';
import { useQuery } from 'react-query';
import { fetchCategoryById } from '../../api/categories';
import { useParams } from 'react-router-dom';
import { CategoryDetail } from '../../components/CategoryDetail';

const CategoryDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, error } = useQuery(['category', id], () => fetchCategoryById(id));

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading category details.</div>;

  return <CategoryDetail category={data} />;
};

export default CategoryDetailPage;