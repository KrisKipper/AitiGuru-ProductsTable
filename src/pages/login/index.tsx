import { Divider, Flex, Typography } from 'antd';
import logo from '../../assets/logo.svg';
import { LoginForm } from '../../features/auth/loginForm/ui/LoginForm';
import { LogoBadge } from '../../shared/ui/LogoBadge';
import { useLoginPage } from './model/useLoginPage';

const LoginPage = () => {
  const { isLoading, apiError, handleFinish, handleRegister } = useLoginPage();

  return (
    <div className="relative w-[527px] rounded-[40px] border-[6px] border-white bg-white px-[58px] py-[48px] shadow-[0px_24px_32px_0px_rgba(0,0,0,0.04)] before:pointer-events-none before:absolute before:inset-0 before:rounded-[34px] before:bg-[linear-gradient(180deg,rgba(35,35,35,0.03)_0%,rgba(35,35,35,0)_50%)] before:content-['']">
      <Flex vertical gap={32}>
        <LogoBadge src={logo} alt='AitiGuru' />

        <div className='text-center'>
          <Typography.Title level={1} className='!mb-[12px] !text-[40px]'>
            Добро пожаловать!
          </Typography.Title>
          <Typography.Text className='!text-gray-400 !text-[18px] !font-medium !leading-[27px] !text-center'>
            Пожалуйста, авторизируйтесь
          </Typography.Text>
        </div>

        <div>
          <LoginForm apiError={apiError} isLoading={isLoading} onSubmit={handleFinish} />
          <Divider plain className='!my-3 !text-gray-400 !text-[16px] !leading-[24px] !font-medium'>
            или
          </Divider>
        </div>

        <div className='text-center text-[#6C6C6C] !text-[18px] leading-[150%] font-normal'>
          Нет аккаунта?{' '}
          <Typography.Link
            onClick={handleRegister}
            className='!font-semibold !text-[#242EDB] !underline !text-[18px] !leading-[150%]'
          >
            Создать
          </Typography.Link>
        </div>
      </Flex>
    </div>
  );
};

export default LoginPage;
