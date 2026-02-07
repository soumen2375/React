export default function Price({ oldPrice, newPrice }) {
    const myStyle = {
        backgroundColor: "#e0c367",
        height: "30px",
        width: "200px",
        borderBottomLeftRadius: "14px",
        borderBottomRightRadius: "14px",
    };

    const oldStyle = {
        textDecoration: "line-through"
    };
    const newStyle = {
        fontWeight: "bold"
    };

    return (
        <div style={myStyle}>
            <span style={oldStyle}>{oldPrice}</span>
            &nbsp; &nbsp; &nbsp;
            <span style={newStyle}>{newPrice}</span>
        </div>
    );
}