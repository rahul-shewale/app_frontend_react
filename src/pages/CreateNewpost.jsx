import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router";

const CreateNewpost = () => {
    const [formData, setFormData] = useState({
        title: "",
        author: "",
        category: "",
        status: "Published",
        content: "",
    });

    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    // Handle Input Change
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    // Handle Submit
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post(
                "http://127.0.0.1:8000/api/create-post",
                formData
            );

            // Clear errors
            setErrors({});

            // Redirect to home
            navigate("/");
        } catch (error) {
            if (error.response && error.response.status === 422) {
                setErrors(error.response.data.errors);
            }
        }
    };

    return (
        <div className="container py-5">
            <h1 className="mb-4">Create New Post</h1>

            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label>Title</label>
                    <input
                        type="text"
                        name="title"
                        className="form-control"
                        value={formData.title}
                        onChange={handleChange}
                    />
                    {errors.title && (
                        <small className="text-danger">{errors.title[0]}</small>
                    )}
                </div>

                <div className="mb-3">
                    <label>Author</label>
                    <input
                        type="text"
                        name="author"
                        className="form-control"
                        value={formData.author}
                        onChange={handleChange}
                    />
                    {errors.author && (
                        <small className="text-danger">{errors.author[0]}</small>
                    )}
                </div>

                <div className="mb-3">
                    <label>Category</label>
                    <input
                        type="text"
                        name="category"
                        className="form-control"
                        value={formData.category}
                        onChange={handleChange}
                    />
                    {errors.category && (
                        <small className="text-danger">{errors.category[0]}</small>
                    )}
                </div>

                <div className="mb-3">
                    <label>Status</label>
                    <select
                        name="status"
                        className="form-control"
                        value={formData.status}
                        onChange={handleChange}
                    >
                        <option value="Published">Published</option>
                        <option value="Draft">Draft</option>
                    </select>
                </div>

                <div className="mb-3">
                    <label>Content</label>
                    <textarea
                        name="content"
                        className="form-control"
                        value={formData.content}
                        onChange={handleChange}
                    ></textarea>
                    {errors.content && (
                        <small className="text-danger">{errors.content[0]}</small>
                    )}
                </div>

                <button type="submit" className="btn btn-primary">
                    Create Post
                </button>

                <Link to="/" className="btn btn-secondary ms-2">
                    Cancel
                </Link>
            </form>
        </div>
    );
};

export default CreateNewpost;