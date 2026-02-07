import Product from "./Product.jsx";

export default function ProductTab() {
    const myStyle = {
        display: "flex",
        flesxWrap: "wrap",
        justifyContent: "center",
        alignItems: "center"
    };

    return (
        <div style={myStyle}>
            <Product title="Logitech MX Master" idx={0} />
            <Product title="Apple Pencil (2nd Gen)" idx={1} />
            <Product title="Zebronics" idx={2} />
            <Product title="Protronics Toad" idx={3} />
        </div>
    );
}