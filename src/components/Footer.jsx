import Logo from "./Logo";
import FacebookIcon from "../assets/facebook.svg"
import InstagramIcon from "../assets/instagram.svg"
import FooterInfo from "./FooterInfo";

function Footer(){
    const institucional = [
        {text: "Sobre Drip Store", link:"/about"},
        {text: "Segurança", link: "/security"},
        {text: "Wishlist", link: "/wishlist"},
        {text: "Blog", link: "/blog"},
        {text: "trabalhe Conosco", link:"/jobs"},
    ];

    const categorias = [
        {text:"Camisetas", link: "/products"},
        {text:"Calças", link: "/products"},
        {text:"Bonés", link: "/products"},
        {text:"Tênis", link: "/products"},
    ];

    const contato =[
        {text:"Av. Santos Dumont, 1510 - Fortaleza, CE", link: "#"},
        {text:"(85) 3051-3411", link: "tel:8530516411"},

    ];
    
    return(
        <footer className="bg-[#1F1F1F] text-gray-300 mt-20">
            <div className="max-w-[1200px] mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
                <div className="space-y-6">
                    <Logo />
                    <p className="text-sm text-gray-400 leading-relaxed">Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero consequuntur dignissimos mollitia. Facere, voluptatum corporis illo quod quisquam id culpa!
                    </p>

                    <div className="flex gap-4">
                        <img src={FacebookIcon} alt="Facebook"
                        className="w-5 h-5 cursor-pointer hover:opacity-70 transition" />
                        <img src={InstagramIcon} alt="Instagram"
                        className="w-5 h-5 cursor-pointer hover:opacity-70 transition" />
                    </div>
                </div>

                    <FooterInfo title="institucional" informations={institucional}/>
                    <FooterInfo title="Categorias" informations={categorias}/>
                    <FooterInfo title="Contato" informations={contato} />
            </div>

            <div className="border-t border-gray-700"></div>


                <div className="max-w-[1200px] mx-auto px-6 py-6 text-center text-sm text-gray-500">
                    <p>© 2026 Digital Store</p>
                </div>
            
        </footer>
    );
}

export default Footer;