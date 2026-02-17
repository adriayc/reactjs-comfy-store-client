import { useSelector } from 'react-redux';
// Components
import { SectionTitle, CheckoutForm, CartTotals } from '../components';

const Checkout = () => {
  const cartTotal = useSelector((state) => state.cartState.cartTotal);

  if (cartTotal === 0) return <SectionTitle text="Your cart is empty" />;
  return (
    <h1>
      <SectionTitle text="place your order" />
      <div className="mt-8 grid gap-8 md:grid-cols-2 items-start">
        <CheckoutForm />
        <CartTotals />
      </div>
    </h1>
  );
};

export default Checkout;
