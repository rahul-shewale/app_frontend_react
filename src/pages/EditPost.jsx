import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams, useNavigate, Link } from 'react-router'

const EditPost = () => {

    const { id } = useParams()
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        title: '',
        author: '',
        category: '',
        status: 'Published',
        content: ''
    })

    const [errors, setErrors] = useState({})
    const [originalData, setOriginalData] = useState(null)

    useEffect(() => {
        fetchPost()
    }, [])

    const fetchPost = async () => {
        try {
            const response = await axios.get(`http://127.0.0.1:8000/api/posts`)
            const post = response.data.find(p => p.id == id)

            if (post) {
                setFormData(post)
                setOriginalData(post)   // 👈 store original
            }

        } catch (error) {
            console.error("Fetch error:", error)
        }
    }

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        // 🔥 Compare current form with original
        if (JSON.stringify(formData) === JSON.stringify(originalData)) {
            alert("No changes detected")
            return
        }

        try {
            await axios.put(
                `http://127.0.0.1:8000/api/update-post/${id}`,
                formData
            )

            alert("Post updated successfully")
            navigate('/')

        } catch (error) {
            if (error.response?.status === 422) {
                setErrors(error.response.data.errors)
            }
        }
    }

    return (
        <div className="container py-5">

            <h1>Edit Post</h1>

            <form onSubmit={handleSubmit}>

                <div className="mb-3">
                    <label>Title</label>
                    <input
                        name="title"
                        className="form-control"
                        value={formData.title}
                        onChange={handleChange}
                    />
                </div>

                <div className="mb-3">
                    <label>Author</label>
                    <input
                        name="author"
                        className="form-control"
                        value={formData.author}
                        onChange={handleChange}
                    />
                </div>

                <div className="mb-3">
                    <label>Category</label>
                    <input
                        name="category"
                        className="form-control"
                        value={formData.category}
                        onChange={handleChange}
                    />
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
                </div>

                <button className="btn btn-primary">Update</button>
                <Link to="/" className="btn btn-secondary ms-2">Cancel</Link>

            </form>
        </div>
    )
}

export default EditPost