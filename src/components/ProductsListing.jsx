import ProductCard from "./ProductCard";
const ProductsListing = ({ products }) => {
    return(
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product, index) => (
                <ProductCard 
                    key={index}
                    id={product.id}
                    image={product.image}
                    name={product.name}
                    category={product.category}
                    price={product.price}
                    priceDiscount={product.priceDiscount}
                />
            ))}
        </div>
    );
};

export default ProductsListing;