// Components
import { Hero, FeaturedProducts } from '../components';
// Utils
import { customFetch } from '../utils';

const url = '/products?featured=true';

// Queries
const featuredProductsQuery = {
  queryKey: ['featuredProducts'],
  queryFn: () => customFetch(url),
};

// Loader;
export const loader = (queryClient) => async () => {
  // React query
  const response = await queryClient.ensureQueryData(featuredProductsQuery);
  const products = response.data.data;

  return { products };
};

const Landing = () => {
  return (
    <>
      {/* HERO */}
      <Hero />
      {/* FEATURED PRODUCTS */}
      <FeaturedProducts />
    </>
  );
};

export default Landing;
