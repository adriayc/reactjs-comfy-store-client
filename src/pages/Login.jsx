import { Form, Link, redirect, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
// Utils
import { customFetch } from '../utils';
// Components
import { FormInput, SubmitBtn } from '../components';
// RTK
import { loginUser } from '../features/user/userSlice';

// Action
export const action =
  (store) =>
  async ({ request }) => {
    const formData = await request.formData();
    const data = Object.fromEntries(formData);

    try {
      const response = await customFetch.post('/auth/local', data);
      console.log(response);
      // Dispatch
      store.dispatch(loginUser(response.data));
      // Toastify
      toast.success('logged in successfully');

      return redirect('/');
    } catch (error) {
      const errorMessage =
        error.response.data.error.message ||
        'please double check your credentials';
      // Toastify
      toast.error(errorMessage);

      return null;
    }
  };

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const loginAsGuestUser = async () => {
    try {
      const response = await customFetch.post('/auth/local', {
        identifier: 'test@test.com',
        password: 'secret',
      });
      console.log(response);
      dispatch(loginUser(response.data));
      // Toastify
      toast.success('welcome guest user');
      // Navigate
      navigate('/');
    } catch (error) {
      console.log(error);
      // Toastify
      toast.error('guest user login error, please try again');
    }
  };

  return (
    <section className="h-screen grid place-items-center">
      <Form
        method="post"
        className="card w-96 p-8 bg-base-100 shadow-lg flex flex-col gap-y-4"
      >
        <h1 className="text-center text-3xl font-bold">Login</h1>
        <FormInput
          type="email"
          label="email"
          name="identifier"
          // defaultValue="test@test.com"
        />
        <FormInput
          type="password"
          label="password"
          name="password"
          // defaultValue="secret"
        />
        <div className="mt-4">
          <SubmitBtn text="login" />
        </div>
        <button
          type="button"
          className="btn btn-secondary btn-block uppercase"
          onClick={loginAsGuestUser}
        >
          guest user
        </button>
        <p className="text-center">
          Not a member yet?{' '}
          <Link
            to="/register"
            className="ml-2 link link-hover link-primary capitalize"
          >
            Register
          </Link>
        </p>
      </Form>
    </section>
  );
};

export default Login;
