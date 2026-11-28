import ProductCard from "./ProductCard";

function ProductsGrid(){
    const products = [
        {
        id: 1,
        name: "Tênis Nike Air Max",
        price: 299,
        oldPrice: 399,
        image: "/home-slide-7.jpeg"
        },
        {
            id:2,
            name: "Tênis Adidas Run",
            price: 249,
            image: "/home-slide-8.jpeg"
        },
        {
            id: 3,
            name: "Tênis Puma Street",
            price: 279,
            oldPrice: 329,
            image: "/home-slide-3.jpeg"
        },
        {
            id:4,
            name: "Tênis K-Swiss V8",
            price: 199,
            image: "/product-thumb-4.jpeg"
        }
    ];

    return(
        <div style={{ display: "flex", gap: "24px", flexWrap: "wrap"}}>
            {products.map(product => (
                <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                price={product.price}
                oldPrice={product.oldPrice}
                image={product.image}
                />
            ))}
        </div>
    );

}

export default ProductsGrid;