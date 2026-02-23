import React, { Component } from 'react'
import { Link } from 'react-router'
export class CreateNewpost extends Component {

  render() {
    return (
      <div>
        <div className="container py-5">
            <div className="mb-4">
                <h1 className="page-title mb-2">Create New Post</h1>
                <nav>
                    <ol className="breadcrumb">
                        <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                        <li className="breadcrumb-item active">Create Post</li>
                    </ol>
                </nav>
            </div>

            <div className="card shadow-sm">
                <div className="card-header bg-white">
                    <h5 className="mb-0">Post Details</h5>
                </div>
                <div className="card-body">

                    <form method='post' id='post-form'>
                        <div className="row mb-3">
                            <div className="col-md-6">
                                <label className="form-label">Title</label>
                                <input type="text" name='title' className="form-control" />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label">Author</label>
                                <input type="text" name='author' className="form-control" />
                            </div>
                        </div>

                        <div className="row mb-3">
                            <div className="col-md-6">
                                <label className="form-label">Category</label>
                                <select name='category'  className="form-select">
                                    <option selected>Select category</option>
                                    <option>Web Development</option>
                                    <option>Programming</option>
                                    <option>Design</option>
                                </select>
                            </div>
                            <div className="col-md-6">
                                <label className="form-label">Status</label>
                                <select name='status'className="form-select">
                                    <option selected>Published</option>
                                    <option>Draft</option>
                                </select>
                            </div>
                        </div>

                        <div className="mb-4">
                            <label className="form-label">Content</label>
                            <textarea className="form-control" name='content' rows="8"></textarea>
                        </div>

                        <div className="d-flex justify-content-end gap-2">
                            <Link to="/" className="btn btn-secondary">Cancel</Link>
                            <button type="submit" className="btn btn-primary">Create Post</button>
                        </div>

                    </form>

                </div>
            </div>
        </div>
      </div>
    )
  }
}

export default CreateNewpost
