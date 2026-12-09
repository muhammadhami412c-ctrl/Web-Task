import { useEffect } from 'react';
import LoginForm from '../views/auth/LoginForm';

function Login() {
  useEffect(() => {
    document.title = 'Sign In | WebTech Studio';
  }, []);

  return <LoginForm />;
}

export default Login;
