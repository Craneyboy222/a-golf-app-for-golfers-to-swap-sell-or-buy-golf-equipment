import { useState } from 'react';

export const useForm = (initialValues: any) => {
  const [values, setValues] = useState(initialValues);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setValues({ ...values, [name]: value });
  };

  return { values, handleChange };
};

export const validateForm = (values: any, validations: any) => {
  const errors: any = {};
  for (const key in validations) {
    if (!values[key]) {
      errors[key] = validations[key].message;
    }
  }
  return errors;
};