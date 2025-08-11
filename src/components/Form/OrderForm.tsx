import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import axios from 'axios';
import 'react-toastify/dist/ReactToastify.css';

interface OrderFormInputs {
  cardNumber: string;
  expirationDate: string;
  cvv: string;
  cardHolderName: string;
}

const OrderForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<OrderFormInputs>();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: OrderFormInputs) => {
    setLoading(true);
    try {
      await axios.post('/api/orders', data);
      toast.success('Order placed successfully!');
    } catch (error) {
      toast.error('Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className=\