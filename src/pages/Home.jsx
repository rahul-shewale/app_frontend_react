import React, { Component } from 'react'
import { Link } from 'react-router'

export class Home extends Component {

  render() {
    return (
        <div>
            <div className="container py-5">

                <div className="text-center mb-4">
                    <h1 className="page-title">Post Management System</h1>
                    <p className="text-muted">Manage your posts efficiently</p>
                </div>

                <div className="card shadow-sm">
                    <div className="card-header bg-white d-flex justify-content-between align-items-center">
                        <h5 className="mb-0">All Posts</h5>
                        <Link to="/create-new-post" className="btn btn-primary">
                            <i className="bi bi-plus-lg"></i> Create New
                        </Link>
                    </div>

                    <div className="card-body p-0">
                        <div className="table-responsive">
                            <table className="table align-middle mb-0">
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

                                    <tr>
                                        <td>1</td>
                                        <td>
                                            <a href="#" className="text-decoration-none">
                                                Getting Started with Bootstrap 5
                                            </a>
                                        </td>
                                        <td>John Doe</td>
                                        <td>Web Development</td>
                                        <td>
                                            <span className="badge bg-success badge-status">
                                                Published
                                            </span>
                                        </td>
                                        <td>2023-07-15</td>
                                        <td className="text-center">
                                            <button className="btn btn-sm btn-primary action-btn me-1">
                                                <i className="bi bi-pencil-fill"></i>
                                            </button>
                                            <button className="btn btn-sm btn-danger action-btn">
                                                <i className="bi bi-trash-fill"></i>
                                            </button>
                                        </td>
                                    </tr>

                                    <tr>
                                        <td>2</td>
                                        <td>
                                            <a href="#" className="text-decoration-none">
                                                Advanced JavaScript Techniques
                                            </a>
                                        </td>
                                        <td>Jane Smith</td>
                                        <td>Programming</td>
                                        <td>
                                            <span className="badge bg-warning text-dark badge-status">
                                                Draft
                                            </span>
                                        </td>
                                        <td>2023-07-10</td>
                                        <td className="text-center">
                                            <button className="btn btn-sm btn-primary action-btn me-1">
                                                <i className="bi bi-pencil-fill"></i>
                                            </button>
                                            <button className="btn btn-sm btn-danger action-btn">
                                                <i className="bi bi-trash-fill"></i>
                                            </button>
                                        </td>
                                    </tr>

                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
  }
}

export default Home
