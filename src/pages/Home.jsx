import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router";

const Home = () => {
  const [posts, setPosts] = useState([]);

  // Fetch posts when component loads
  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:8000/api/posts");
      setPosts(response.data);
    } catch (error) {
      console.error("Error fetching posts:", error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this post?")) {
      return;
    }

    try {
      await axios.delete(`http://127.0.0.1:8000/api/delete-post/${id}`);

      // refresh posts
      fetchPosts();
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  return (
    <div className="container py-5">
      <div className="text-center mb-4">
        <h1>Post Management System</h1>
      </div>

      <div className="card shadow-sm">
        <div className="card-header d-flex justify-content-between">
          <h5>All Posts</h5>
          <Link to="/create-new-post" className="btn btn-primary">
            Create New
          </Link>
        </div>

        <div className="card-body p-0">
          <table className="table mb-0">
            <thead>
              <tr>
                <th>#</th>
                <th>Title</th>
                <th>Author</th>
                <th>Category</th>
                <th>Status</th>
                <th>Date</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {posts.length > 0 ? (
                posts.map((post, index) => (
                  <tr key={post.id}>
                    <td>{index + 1}</td>
                    <td>{post.title}</td>
                    <td>{post.author}</td>
                    <td>{post.category}</td>
                    <td>
                      <span
                        className={`badge ${post.status === "Published" ? "bg-success" : "bg-warning text-dark"}`}
                      >
                        {post.status}
                      </span>
                    </td>
                    <td>{post.created_at?.substring(0, 10)}</td>
                    <td className="text-center">
                      <Link
                        to={`/edit-post/${post.id}`}
                        className="btn btn-sm btn-primary me-2"
                      >
                        Edit
                      </Link>

                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(post.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center">
                    No posts found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Home;
