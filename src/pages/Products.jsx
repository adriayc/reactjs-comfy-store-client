// Components
import { Filters, PaginationContainer, ProductsContainer } from '../components';
// Utils
import { customFetch } from '../utils';

const url = '/products';

export const loader =
  (queryClient) =>
  async ({ request }) => {
    // Get params from URL
    // const params = new URL(request.url).searchParams.entries();
    // const search = params.get('search');
    // console.log(search);
    const params = Object.fromEntries([
      ...new URL(request.url).searchParams.entries(),
    ]);
    // console.log(params);

    const response = await customFetch(url, {
      params,
    });
    const products = response.data.data;
    const meta = response.data.meta;

    return { products, meta, params };
  };

const Products = () => {
  return (
    <>
      {/* FILTERS */}
      <Filters />
      {/* PRODUCTS CONTAINER */}
      <ProductsContainer />
      {/* PAGINATION CONTAINER */}
      <PaginationContainer />
    </>
  );
};

export default Products;
