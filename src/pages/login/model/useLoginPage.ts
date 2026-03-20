import { message } from 'antd';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import type { AppDispatch } from '../../../app/store/store';
import { setCredentials } from '../../../entities/auth/model/authSlice';
import { type LoginFormValues } from '../../../features/auth/loginForm/ui/LoginForm';
import { useLoginMutation } from '../../../shared/api/authApi';

export const useLoginPage = () => {
  const [login, { isLoading }] = useLoginMutation();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const [apiError, setApiError] = useState<string | null>(null);

  const handleFinish = async (values: LoginFormValues) => {
    setApiError(null);
    try {
      const response = await login({
        username: values.username,
        password: values.password,
        expiresInMins: 60,
      }).unwrap();

      dispatch(
        setCredentials({
          accessToken: response.accessToken,
          refreshToken: response.refreshToken,
          username: response.username,
          rememberMe: values.remember,
        }),
      );

      message.success('Вы успешно вошли');
      navigate('/products');
    } catch (error) {
      const err = error as { data?: { message?: string }; status?: number };
      const msg =
        err.data?.message ??
        (err.status === 400 ? 'Неверный логин или пароль' : 'Не удалось выполнить вход');
      setApiError(msg);
      message.error(msg);
    }
  };

  const handleRegister = () => {
    message.info('Регистрация не требуется для тестового');
  };

  return {
    isLoading,
    apiError,
    handleFinish,
    handleRegister,
  };
};
