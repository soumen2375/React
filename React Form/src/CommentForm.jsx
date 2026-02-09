import { useState } from "react";
import "./CommentForm.css";

export default function CommentForm() {
    const [formData, setFormData] = useState({
        fullName: "",
        mailId: "",
        subject: "",
        comments: ""
    });

    const handleFormChange = (event) => {
        const { name, value } = event.target;
        setFormData((curr) => ({
            ...curr,
            [name]: value
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        setFormData({
            fullName: "",
            mailId: "",
            subject: "",
            comments: ""
        });
    };

    return (
        <div className="card">
            <form onSubmit={handleSubmit}>
                <h2 className="form-title">Contact Us</h2>
                <p className="form-subtitle">We’ll get back to you shortly</p>

                <label htmlFor="fullName">Full Name</label>
                <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    placeholder="Enter your name"
                    value={formData.fullName}
                    onChange={handleFormChange}
                />

                <label htmlFor="mailId">E-mail ID</label>
                <input
                    type="email"
                    id="mailId"
                    name="mailId"
                    placeholder="Enter your email"
                    value={formData.mailId}
                    onChange={handleFormChange}
                />

                <label htmlFor="subject">Subject</label>
                <input
                    type="text"
                    id="subject"
                    name="subject"
                    placeholder="Enter subject"
                    value={formData.subject}
                    onChange={handleFormChange}
                />

                <label htmlFor="comments">Comments</label>
                <textarea
                    id="comments"
                    name="comments"
                    placeholder="Write your comments..."
                    value={formData.comments}
                    onChange={handleFormChange}
                />

                <button type="submit">Submit</button>
            </form>
        </div>
    );
}
