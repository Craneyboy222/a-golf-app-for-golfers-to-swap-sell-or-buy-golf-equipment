import React from 'react';
import { useForm } from 'react-hook-form';
import { registerUser } from '../api/users';

interface RegisterFormInputs {
  username: string;
  email: string;
  password: string;
}

const RegisterPage: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterFormInputs>();

  const onSubmit = async (data: RegisterFormInputs) => {
    try {
      await registerUser(data);
      alert('Registration successful! Please log in.');
    } catch (error) {
      alert('Registration failed. Please try again.');
    }
  };

  return (
    <div className=\