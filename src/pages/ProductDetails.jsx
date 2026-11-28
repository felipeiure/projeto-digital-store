import Gallery from "../components/Gallery";
import ProductCard from "../components/ProductCard";
import BuyBox from "../components/BuyBox";
import ProductOptions from "../components/ProductOptions";

function ProductDetails() {
  const images = [
    {src: "/produc-image-1.jpeg"},
    {src: "/produc-image-2.jpeg"},
    {src: "/produc-image-3.jpeg"},
  ];

 const relatedProducts = [
    {
      id: 1,
      name: "K-Swiss V8 - Masculino",
      image: "/product-thumb-1.jpeg",
      price: 200,
      oldPrice: 250,
    },
    {
      id: 2,
      name: "Nike - Masculino",
      image: "/product-thumb-2.jpeg",
      price: 180,
    },
    {
      id: 3,
      name: "K-Swiss V8 - Preto",
      image: "/product-thumb-3.jpeg",
      price: 220,
    },
  ];
  
    return (
    <section className="max-w-[1200px] mx-auto px-4 py-10">

       {/* TOPO */}
      <div className="grid grid-cols-1 lg:grid-cols-[700px_1fr] gap-10">

        {/* GALERIA */}
        <Gallery
          images={images}
          height="570px"
          radius="8px"
        />

        {/* BUY BOX */}
        <BuyBox
          name="Tênis Nike Revolution 6 Next Nature"
          reference="REF: 38416711"
          stars={4.5}
          rating={90}
          price={219.9}
          priceDiscount={189.9}
          description="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
        >

          {/* CORES */}
          <ProductOptions
            title="Cores"
            options={["#000000", "#ffffff", "#ff0000"]}
            shape="circle"
            type="color"
          />

          {/* TAMANHOS */}
          <ProductOptions
            title="Tamanho"
            options={["39", "40", "41", "42", "43"]}
            shape="square"
            type="text"
            radius="4px"
          />

        </BuyBox>
      </div>

      {/* PRODUTOS RECOMENDADOS */}
      <div className="mt-20">
        <h2 className="text-2xl font-bold mb-6">
          Produtos recomendados
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {relatedProducts.map(product => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>

    </section>
  );
}

export default ProductDetails;
