// Components
import { Hero } from '../components';
// Utils
import { customFetch } from '../utils';

const url = '/products?featured=true';

// Loader;
export const loader = async () => {
  const response = await customFetch(url);
  const products = response.data.data;

  return { products };
};

const Landing = () => {
  return (
    <>
      {/* HERO */}
      <Hero />
    </>
  );
};

export default Landing;
