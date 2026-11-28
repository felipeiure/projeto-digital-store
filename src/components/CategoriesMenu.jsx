const categories = [
  {
    name: "Camisetas",
    icon: "t-shirt.png",
  },
  {
    name: "Calças",
    icon: "/man.png",
  },
  {
    name: "Bonés",
    icon: "/cap.png",
  },
  {
    name: "Headphones",
    icon: "/headphones.png",
  },
  {
    name: "Tênis",
    icon: "/sneakers.png",
  },
];

function CategoriesMenu() {
  return (
    <section className="py-12">
      <h2 className="text-center text-lg font-semibold mb-8">
        Coleções em destaque
      </h2>

      <div
        className="
          flex 
          flex-wrap 
          justify-center 
          gap-6
        "
      >
        {categories.map((category, index) => (
          <div
            key={index}
            className="
              flex 
              flex-col 
              items-center 
              cursor-pointer
              group
            "
          >
            <div
              className="
                w-20 
                h-20 
                rounded-full 
                bg-white 
                flex 
                items-center 
                justify-center 
                shadow-sm
                transition
                group-hover:bg-primary/10
              "
            >
              <img
                src={category.icon}
                alt={category.name}
                className="w-8 h-8"
              />
            </div>

            <span className="mt-3 text-sm font-medium">
              {category.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CategoriesMenu;
