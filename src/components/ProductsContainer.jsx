// Components
import ProductsGrid from './ProductsGrid';
import ProductsList from './ProductsList';

const ProductsContainer = () => {
  return (
    <>
      {/* PRODUCTS LIST */}
      <ProductsList />
      {/* PRODUCTS GRID */}
      <ProductsGrid />
    </>
  );
};

export default ProductsContainer;
