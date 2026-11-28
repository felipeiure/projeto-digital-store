import BuyBox from "../components/BuyBox";
import Gallery from "../components/Gallery";
import ProductOption from "../components/ProductOptions";
import Layout from "./Layout";
import Section from "../components/Section";
import ProductListing from "../components/ProductsListing";

function ProductViewPage(){
    const products = Array(4).fill({
        name: "K-Swiss V8 - Masculino",
        category: "Tênis",
        price: 200,
        priceDiscount: 149.9,
        image: "/product-thumb-3.jpeg"
    })
    
    return(
        <Layout>
            <div
            style={{
                display: "flex",
                gap: "40px",
                alignItems: "flex-start",
                padding: "40px"
            }}
            >
                <Gallery
                width="700px"
                height="570px"
                radius="4px"
                images={[
                    {src: "/product-thumb-5.jpeg" },
                    {src: "/product-thumb-2.jpeg"},
                    {src: "/produc-image-2.jpeg"}
                ]}
                />

                <BuyBox
                name="Tênis Nike Air"
                reference="REF123456"
                stars={4.7}
                rating={132}
                price={200}
                priceDiscount={149.9}
                description="Tênis confortável e estilozo, ideal para o dia a dia."
                >
                    <ProductOption
                    options={["39","40","41","42"]}
                    type="text"
                    shape="square"
                    radius="4px"
                    />

                    <ProductOption
                    options={["#000000", "#ffffff", "#ff0000"]}
                    type="color"
                    shape="circle"
                    />
                </BuyBox>  
                <Section title="Produtos Relacionados" titleAlign="left">
                    <ProductListing products={products} />
                </Section>
            </div>
        </Layout>
    );
}

export default ProductViewPage;