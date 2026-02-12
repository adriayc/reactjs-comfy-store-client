import { useLoaderData } from 'react-router-dom';
import { customFetch, formatPrice } from '../utils';

// Loader
export const loader = async ({ params }) => {
  const response = await customFetch(`/products/${params.id}`);

  return { product: response.data.data };
};

const SingleProduct = () => {
  const { product } = useLoaderData();
  const { title, image, price, description, colors, company } =
    product.attributes;
  const dollarAmount = formatPrice(price);

  return <h1 className="text-4xl">SingleProduct</h1>;
};

export default SingleProduct;
