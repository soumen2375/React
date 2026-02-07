import Price from "./Price.jsx";
import "./Product.css";

export default function Product({ title, idx }) {

    let description = [["8000 DPI", "5 Programmble Buttons"], ["Intutive Touch Surface", "Designed for iPad Pro"],
    ["Designed for iPad Pro", "Intutive Touch Surface"], ["Wireless Mouse 2.4GHz", "Optical Orientation"]];

    let oldPrice = ["12,495", "11,900", "1,599", "599"];
    let newPrice = ["8,999", "9,199", "899", "278"];

    return (
        <div className="Product">
            <h4>{title}</h4>
            <p>{description[idx][0]}</p>
            <p>{description[idx][1]}</p>
            <Price oldPrice={oldPrice[idx]} newPrice={newPrice[idx]} />
        </div>
    );
}