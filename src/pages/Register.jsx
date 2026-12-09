import { useEffect } from 'react';
import RegisterForm from '../views/auth/RegisterForm';

function Register() {
  useEffect(() => {
    document.title = 'Sign Up | WebTech Studio';
  }, []);

  return <RegisterForm />;
}

export default Register;
