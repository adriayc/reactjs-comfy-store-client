import { redirect, useLoaderData } from 'react-router-dom';
import { toast } from 'react-toastify';
// Utils
import { customFetch } from '../utils';
// Components
import {
  ComplexPaginationContainer,
  OrdersList,
  // PaginationContainer,
  SectionTitle,
} from '../components';

// Queries
const ordersQuery = (params, user) => {
  return {
    queryKey: [
      'orders',
      user.username,
      params.page ? parseInt(params.page) : 1,
    ],
    queryFn: () =>
      customFetch.get('/orders', {
        params,
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      }),
  };
};

// Loader
export const loader =
  (store, queryClient) =>
  async ({ request }) => {
    const user = store.getState().userState.user;
    if (!user) {
      toast.warn('You must logged in to view orders');
      return redirect('/login');
    }
    const params = Object.fromEntries([
      ...new URL(request.url).searchParams.entries(),
    ]);

    try {
      // React query
      const response = await queryClient.ensureQueryData(
        ordersQuery(params, user),
      );

      return { orders: response.data.data, meta: response.data.meta };
    } catch (error) {
      console.log(error);
      const errorMessage = error.response.data.error.message;
      // Toastify
      toast.error(errorMessage);

      if (error?.response?.status === 401 || error?.response?.status === 403)
        return redirect('/login');
      return null;
    }
  };

const Orders = () => {
  const { meta } = useLoaderData();

  if (meta.pagination.total < 1) {
    return <SectionTitle text="please make an order" />;
  }

  return (
    <>
      <SectionTitle text="Your orders" />
      {/* ORDERS LIST */}
      <OrdersList />
      {/* PAGINATION CONTAINER */}
      {/* <PaginationContainer /> */}
      <ComplexPaginationContainer />
    </>
  );
};

export default Orders;
