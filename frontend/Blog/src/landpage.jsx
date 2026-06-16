import { useEffect, useMemo, useState } from 'react'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000'

const emptyBlog = {
  id: '',
  name: '',
  title: '',
  learn: '',
  author: '',
}

async function readJson(response) {
  const text = await response.text()
  return text ? JSON.parse(text) : {}
}

async function fetchBlogs() {
  const response = await fetch(`${API_BASE_URL}/blogs/`)
  const result = await readJson(response)

  if (!response.ok) {
    throw new Error(result.detail ?? 'Unable to load blogs.')
  }

  return result
}

function LandPage({ user, onLogout }) {
  const [blogs, setBlogs] = useState([])
  const [formData, setFormData] = useState(emptyBlog)
  const [editingId, setEditingId] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [status, setStatus] = useState(null)

  const sortedBlogs = useMemo(
    () => [...blogs].sort((first, second) => first.id - second.id),
    [blogs],
  )

  const loadBlogs = async (clearStatus = true) => {
    setIsLoading(true)
    if (clearStatus) {
      setStatus(null)
    }

    try {
      setBlogs(await fetchBlogs())
    } catch (error) {
      setStatus({ type: 'error', message: error.message })
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    let shouldUpdate = true

    fetchBlogs()
      .then((result) => {
        if (shouldUpdate) {
          setBlogs(result)
        }
      })
      .catch((error) => {
        if (shouldUpdate) {
          setStatus({ type: 'error', message: error.message })
        }
      })
      .finally(() => {
        if (shouldUpdate) {
          setIsLoading(false)
        }
      })

    return () => {
      shouldUpdate = false
    }
  }, [])

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }))
  }

  const resetForm = () => {
    setFormData(emptyBlog)
    setEditingId(null)
  }

  const handleEdit = (blog) => {
    setEditingId(blog.id)
    setFormData({
      id: String(blog.id),
      name: blog.name ?? '',
      title: blog.title ?? '',
      learn: blog.learn ?? '',
      author: blog.author ?? '',
    })
    setStatus(null)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const payload = {
      name: formData.name.trim(),
      title: formData.title.trim(),
      learn: formData.learn.trim(),
      author: formData.author.trim(),
    }

    if (!payload.name || !payload.title || !payload.learn || !payload.author) {
      setStatus({ type: 'error', message: 'Please fill every blog field.' })
      return
    }

    if (!editingId) {
      payload.id = formData.id ? Number(formData.id) : null
    }

    setIsSaving(true)
    setStatus(null)

    try {
      const response = await fetch(
        editingId
          ? `${API_BASE_URL}/blogs/${editingId}`
          : `${API_BASE_URL}/blogs/`,
        {
          method: editingId ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        },
      )
      const result = await readJson(response)

      if (!response.ok) {
        throw new Error(result.detail ?? 'Unable to save blog.')
      }

      setStatus({ type: 'success', message: result.message })
      resetForm()
      await loadBlogs(false)
    } catch (error) {
      setStatus({ type: 'error', message: error.message })
    } finally {
      setIsSaving(false)
    }
  }

  const handleDelete = async (blogId) => {
    setStatus(null)

    try {
      const response = await fetch(`${API_BASE_URL}/blogs/${blogId}`, {
        method: 'DELETE',
      })
      const result = await readJson(response)

      if (!response.ok) {
        throw new Error(result.detail ?? 'Unable to delete blog.')
      }

      setStatus({ type: 'success', message: result.message })
      if (editingId === blogId) {
        resetForm()
      }
      await loadBlogs(false)
    } catch (error) {
      setStatus({ type: 'error', message: error.message })
    }
  }

  return (
    <main className="blog-page">
      <header className="blog-header">
        <div>
          <p className="eyebrow">Welcome {user}</p>
          <h1>Blog manager</h1>
        </div>
        <button className="secondary-button" type="button" onClick={onLogout}>
          Logout
        </button>
      </header>

      <section className="blog-shell">
        <form className="blog-form" onSubmit={handleSubmit}>
          <h2>{editingId ? `Edit blog #${editingId}` : 'Create blog'}</h2>

          {!editingId && (
            <>
              <label htmlFor="blog-id">Blog ID</label>
              <input
                id="blog-id"
                name="id"
                type="number"
                min="1"
                value={formData.id}
                onChange={handleChange}
                placeholder="Auto"
              />
            </>
          )}

          <label htmlFor="blog-name">Name</label>
          <input
            id="blog-name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="Blog name"
          />

          <label htmlFor="blog-title">Title</label>
          <input
            id="blog-title"
            name="title"
            type="text"
            value={formData.title}
            onChange={handleChange}
            placeholder="Blog title"
          />

          <label htmlFor="blog-learn">Learn</label>
          <textarea
            id="blog-learn"
            name="learn"
            value={formData.learn}
            onChange={handleChange}
            placeholder="What readers will learn"
            rows="5"
          />

          <label htmlFor="blog-author">Author</label>
          <input
            id="blog-author"
            name="author"
            type="text"
            value={formData.author}
            onChange={handleChange}
            placeholder="Author name"
          />

          <div className="form-actions">
            <button type="submit" disabled={isSaving}>
              {isSaving ? 'Saving...' : editingId ? 'Update blog' : 'Add blog'}
            </button>
            {editingId && (
              <button
                className="secondary-button"
                type="button"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}
          </div>

          {status && (
            <p className={`form-status ${status.type}`} role="status">
              {status.message}
            </p>
          )}
        </form>

        <section className="blog-list" aria-labelledby="blog-list-title">
          <div className="list-header">
            <h2 id="blog-list-title">All blogs</h2>
            <button
              className="secondary-button"
              type="button"
              onClick={loadBlogs}
              disabled={isLoading}
            >
              Refresh
            </button>
          </div>

          {isLoading ? (
            <p className="empty-state">Loading blogs...</p>
          ) : sortedBlogs.length === 0 ? (
            <p className="empty-state">No blogs yet.</p>
          ) : (
            <div className="blog-grid">
              {sortedBlogs.map((blog) => (
                <article className="blog-card" key={blog.id}>
                  <div className="blog-card-header">
                    <span>#{blog.id}</span>
                    <strong>{blog.author}</strong>
                  </div>
                  <h3>{blog.title}</h3>
                  <p className="blog-name">{blog.name}</p>
                  <p>{blog.learn}</p>
                  <div className="card-actions">
                    <button type="button" onClick={() => handleEdit(blog)}>
                      Edit
                    </button>
                    <button
                      className="danger-button"
                      type="button"
                      onClick={() => handleDelete(blog.id)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </section>
    </main>
  )
}

export default LandPage
