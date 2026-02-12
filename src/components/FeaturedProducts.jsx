// Components
import ProductsGrid from './ProductsGrid';
import SectionTitle from './SectionTitle';

const FeaturedProducts = () => {
  return (
    <div className="pt-24">
      {/* TITLE */}
      <SectionTitle text="featured products" />
      {/* Products */}
      <ProductsGrid />
    </div>
  );
};

export default FeaturedProducts;
