function AirJordanPromo() {
  return (
    <section className="bg-gray-100 
        rounded-2xl 
        p-6 
        sm:p-8 
        lg:p-12
        flex 
        flex-col 
        lg:flex-row 
        items-center 
        justify-between 
        gap-8">
      
      {/* Texto */}
      <div className="w-full lg:w-1/2 order-2 lg:order-1 text-center lg:text-left">
        <span className="text-sm font-semibold text-primary">
          Oferta especial
        </span>

        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mt-2">
          Air Jordan edição especial
        </h2>

        <p className="text-gray-600 mt-4 text-sm sm:text-base leading-relaxed">
          Garanta o seu Air Jordan com até <strong>30% de desconto</strong>.
          Conforto, estilo e performance em um só produto.
        </p>

        <button className="mt-6 bg-pink-700 text-white px-6 py-3 rounded-lg font-semiboldm w-full sm:w-auto hover:opacity-90 transition">
          Comprar agora
        </button>
      </div>

      {/* Imagem */}
      <img
        src="/product-thumb-2.jpeg"
        alt="Air Jordan"
        className="max-w-xs lg:max-w-sm"
      />
    </section>
  );
}

export default AirJordanPromo;
