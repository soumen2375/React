import { useState } from "react";

export default function Form() {
    let [formData, setFormData] = useState({
        fullName: "",
        userName: "",
        password: ""
    });

    let handleInputChange = (event) => {
        setFormData((currData) => {
            return { ...currData, [event.target.name]: event.target.value }
        });
    };

    let handleSubmit = (event) => {
        console.log(formData); 
        event.preventDefault();
        setFormData({
        fullName: "",
        userName: "",
        password: ""
        });
    };

    return (
        <>
            <form onSubmit = {handleSubmit}>
                <label htmlFor="fullName">Full Name: </label>
                <input type="text" placeholder="enter your name"
                    onChange={handleInputChange} value={formData.fullName}
                    name="fullName" id="fullName"
                />
                <br></br><br></br>
                <label htmlFor="userName">Username: </label>
                <input type="text" placeholder="enter your username"
                    onChange={handleInputChange} value={formData.userName}
                    name="userName" id="userName"
                />
                <br></br><br></br>
                <label htmlFor="password">Password: </label>
                <input type="password" placeholder="enter your password"
                    onChange={handleInputChange} value={formData.password}
                    name="password" id="password"
                />
                <br></br><br></br>
                <button>Submit</button>
            </form>
        </>
    )
}