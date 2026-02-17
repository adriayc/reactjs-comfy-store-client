// Components
import { Filters, PaginationContainer, ProductsContainer } from '../components';
// Utils
import { customFetch } from '../utils';

const url = '/products';

// Queries
const allProductsQuery = (queryParams) => {
  const { search, category, company, sort, price, shipping, page } =
    queryParams;

  return {
    queryKey: [
      'products',
      search ?? '',
      category ?? 'all',
      company ?? 'all',
      sort ?? 'a-z',
      price ?? 100000,
      shipping ?? false,
      page ?? 1,
    ],
    queryFn: () => customFetch.get(url, { params: queryParams }),
  };
};

// Loader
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

    // React Query
    const response = await queryClient.ensureQueryData(
      allProductsQuery(params),
    );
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
