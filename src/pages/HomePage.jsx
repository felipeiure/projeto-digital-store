import Layout from './Layout';
import Gallery from '../components/Gallery';
import Section from '../components/Section';
import ProductsListing from "../components/ProductsListing";

import Banner1 from "../../public/home-slide-5.jpeg";
import Banner2 from "../../public/home-slide-6.jpeg";
import Banner3 from "../../public/home-slide-2.jpeg";
import Tenis from "../../public/produc-image-3.jpeg"
import AirJordanPromo from '../components/AirJordanPromo';
import CategoriesMenu from '../components/CategoriesMenu';

function HomePage(){
    const slides = [
        {src: Banner1},
        {src: Banner2},
        {src: Banner3}
    ];

    const products = Array(8).fill({
        name: "K-Swiss V8 - Masculino",
        category: "Tênis",
        price: 200,
        priceDiscount: 149.9,
        image: Tenis
    });
    
    return(
        <Layout>
            <section className="max-w-[1200px] mx-auto px-4 py-12 bg-gray-50">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                    <div className="space-y-6">
                        <span className="text-sm font-semibold text-yellow-600">
                            Melhores ofertas personalizadas
                        </span>

                        <h1 className="text-4xl font-bold leading-tight">
                            Queima de estoque Nike
                        </h1>

                        <p className="text-gray-600 max-w-md">
                            Conseguir alcançar seu máximo nunca foi tão fácil.
                            Aproveite nossas ofertas exclusivas.
                        </p>

                        <button className="bg-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-pink-700 transition">
                            Ver Ofertas
                        </button>
                    </div>
                    <div className="flex justify-center">
                        <Gallery
                        height="420px"
                        images={slides}
                        radius="12px"
                        />
                    </div>
                </div>
            </section>
            
            

            <Section title="Coleções em destaque" titleAlign="left">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="relative rounded-xl overflow-hidden group">
                        <img src='/collection-1.png' alt='Collection-1' className="rounded-xl" />
                        <div className="absolute inset-0 flex flex-col justify-end p-5">
                        <button className="mt-3 w-fit bg-white text-pink-600 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-100 transition">
                            Comprar
                        </button>
                        </div>
                    </div>
                    
                    <div className="relative rounded-xl overflow-hidden group">
                        <img src='/collection-2.png' alt='Collection-2' className="rounded-xl" />
                        <div className="absolute inset-0 flex flex-col justify-end p-5">
                            <button className="mt-3 w-fit bg-white text-pink-600 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-100 transition">
                                Comprar
                            </button>
                        </div>
                    </div>
                    
                    <div className="relative rounded-xl overflow-hidden group">
                        <img src='/collection-3.png' alt='Collection-3' className="rounded-xl" />
                        <div className="absolute inset-0 flex flex-col justify-end p-5">
                            <button className="mt-3 w-fit bg-white text-pink-600 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-100 transition">
                                Comprar
                            </button>
                        </div>
                    </div>
                    
                </div>
            </Section>

            <CategoriesMenu />
            

            <Section title="Produtos em alta" titleAlign="left">
                <ProductsListing products={products} />
            </Section>

            <AirJordanPromo />
        </Layout>
    );
}

export default HomePage;