import { useState } from "react";

function ProductOption ({
    options = [],
  type = "text",      // "text" | "color"
  shape = "square",   // "square" | "circle"
  radius = "4px"
}){
    const [selected, setSelected] = useState(null);

    return(
        <div style={{display: "flex", gap: "12px", marginTop: "16px"}}>
            {options.map((option, index) => {
                const isSelected = selected === option;

                return(
                    <div
                    key={index}
                    onClick={()=> setSelected(option)}
                    style={{
                        width: shape === "circle" ? "31px" : "46px",
                        height: "46px",
                        borderRadius: shape === "circle" ? "50%" : radius,
                        border: isSelected
                        ? "2px solid #C92071"
                        : "1px solid #CCCCCC",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        backgroundColor:
                        type === "color" ? option : "transparent",
                        color: "#474747",
                        fontSize: "16px",
                        fontWeight: "500"
                    }}
                    >
                        {type === "text" && option}
                        </div>
                );
            })}
        </div>
    );
}

export default ProductOption;