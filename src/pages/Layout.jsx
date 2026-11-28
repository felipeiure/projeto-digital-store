import Footer from "../components/Footer";
import Header from "../components/Header";

function Layout({ children }) {
    return(
        <>
        
        <main style={{maxWidth: "1200px", margin: "0 auto", padding: "0 20px"}}>
        {children}
        </main>
        
        </>
    );
}

export default Layout;