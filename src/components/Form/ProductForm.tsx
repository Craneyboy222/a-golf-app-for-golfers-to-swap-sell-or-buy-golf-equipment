import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import axios from 'axios';
import 'react-toastify/dist/ReactToastify.css';

interface ProductFormInputs {
  title: string;
  description: string;
  price: number;
  category: string;
  condition: string;
  images: FileList;
}

const ProductForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<ProductFormInputs>();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: ProductFormInputs) => {
    setLoading(true);
    const formData = new FormData();
    formData.append('title', data.title);
    formData.append('description', data.description);
    formData.append('price', data.price.toString());
    formData.append('category', data.category);
    formData.append('condition', data.condition);
    Array.from(data.images).forEach(image => formData.append('images', image));

    try {
      await axios.post('/api/listings', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      toast.success('Product listed successfully!');
    } catch (error) {
      toast.error('Failed to list product. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className=\