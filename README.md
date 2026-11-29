# Blog API

A full stack blog application with a Python REST API backend and a JavaScript frontend. Users can create, read, update and delete blog posts through a web interface that talks to the backend API.

## Features

- Create, view, edit and delete blog posts
- REST API backend built with Python
- JavaScript frontend connected to the API
- *(Add more here if your app has them, such as user login, comments or categories)*

## Tech Stack

- **Backend:** Python, <<FRAMEWORK: FastAPI / Django / Flask>>
- **Frontend:** JavaScript, HTML, CSS <<add React if you used it>>
- **Database:** <<DATABASE: SQLite / MySQL / PostgreSQL / MongoDB>>

## Project Structure

```
BLOG_API/
├── blog_backend/     # Python REST API
└── frontend/Blog/    # JavaScript frontend
```

## How to Run

### 1. Clone the repository

```bash
git clone https://github.com/Tejareddy0921/BLOG_API.git
cd BLOG_API
```

### 2. Start the backend

```bash
cd blog_backend
pip install -r requirements.txt
<<RUN COMMAND, for example: uvicorn main:app --reload>>
```

The API runs at `http://localhost:8000`.

### 3. Start the frontend

```bash
cd frontend/Blog
npm install
npm start
```

Open the address shown in the terminal in your browser.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/posts` | Get all blog posts |
| GET | `/posts/{id}` | Get a single post |
| POST | `/posts` | Create a new post |
| PUT | `/posts/{id}` | Update a post |
| DELETE | `/posts/{id}` | Delete a post |

*(Change these paths to match your code.)*

## Author

**Bheemireddy Teja Bhanu Prakash Reddy**
[GitHub](https://github.com/Tejareddy0921) | [LinkedIn](https://www.linkedin.com/in/bheemireddyteja-bhanu-prakash-reddy-python)
