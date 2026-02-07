// Using "useState" build Liked Button
import { useState } from "react";

export default function LikedButton() {
    const [isLiked, setisLiked] = useState(true);

    function isToggle() {
        setisLiked(!isLiked);
    }

    return (
        <div>
            <p onClick={isToggle}>
                {isLiked ? <i className="fa-regular fa-heart"></i> : <i className="fa-solid fa-heart"></i>}
            </p>
        </div>
    );
}