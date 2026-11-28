function Collections(){
    const collections = [
        {id: 1, title: "Novo drop Supreme", image: "/collection-1.png"},
        {id: 2, title: "Coleção Adidas", image: "/collection-2.png"},
        {id: 3, title: "Coleção Nike", image: "/product-thumb-5.jpeg"}
    ];

    return(
        <div style={{display: "flex", gap: "24px"}}>
            {collections.map(item => (
                <div key={item.id} style={{position: "relative", width: "300px"}}>
                    <img
                    src={item.image}
                    alt={item.title}
                    style={{width: "100%", borderRadius: "8px"}}
                    />
                    <h3 style={{ position: "absolute", bottom: "16px", left: "16px", color: "#fff"}}>
                        {item.title}
                    </h3>
                    </div>
            ))}
        </div>
    );
}

export default Collections;