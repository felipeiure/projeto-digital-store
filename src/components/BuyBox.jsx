import StarIcon from "../assets/star-icon.svg";

function BuyBox({name,reference, stars, rating, price, priceDiscount,description, children}){
    return(
        <div style={{maxWidth: "420px", background: "#FFFFFF", padding: "24px", borderRadius: "8px", boxShadow: "0 2px 12px rgba(0,0,0,0.08)"}}>
            <h2 style={{ fontSize: "32px", color: "#1F1F1F"}}>{name}</h2>

            <p style={{fontSize: "12px", color: "#666666"}}>
                REF: {reference}
            </p>

            <div style={{display: "flex", alignItems: "center", gap: "8px", margin: "12px 0"}}>
                <div style={{backgroundColor: "#F6AA1C", color: "#FFFFFF", padding: "4px 8px", borderRadius: "4px", display: "flex", alignItems: "center", gap: "4px", fontSize: "14px", fontWeight: "bold"}}
                >
                    {stars}
                    <img src={StarIcon} alt="star" />
                </div>
                    <span style={{fontSize: "14px", color: "#8F8F8F"}}>
                        ({rating} avaliações)
                    </span>
                    </div>
                    
                <div style={{ margin: "16px 0" }}>
                    {priceDiscount ? (
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                        <span
                            style={{ 
                                fontSize: "16px",
                                color: "#CCCCCC",
                                textDecoration: "line-through"
                                }}
                    >
                        R$ {price}
                        </span>
                        <strong style={{ fontSize: "32px", color: "#474747" }}>
                            R$ {priceDiscount}
                        </strong>
                    </div>
                            ) : (
                        <strong style={{ fontSize: "32px", color: "#474747" }}>
                            R$ {price}
                        </strong>
                                )}
                    </div>

                        {children} 

                    <p
                        style={{
                            fontSize: "14px",
                            color: "#474747",
                            margin: "16px 0"
                                }}
                    >
                        {description}
                    </p>
                    <button style={{
                        width: "100%",
                        height: "48px",
                        backgroundColor: "#F6AA1C",
                        color: "#FFFFFF",
                        border: "none",
                        borderRadius: "4px",
                        fontSize: "16px",
                        fontWeight: "bold",
                        cursor: "pointer"
                    }} onClick={() => 
                        addToCart({
                            id,
                            name,
                            price,
                            image,
                        })
                    } className="w-full bg-pink-600 text-white py-3 rounded font-semibold">COMPRAR</button>
        </div>
    );
}

export default BuyBox;