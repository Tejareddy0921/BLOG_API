# Blog API

A full stack blog application with a Python REST API backend and a React frontend. Users can create, read, update and delete blog posts through a web interface that talks to the backend API.

## Features

- Create, view, edit and delete blog posts
- REST API backend built with Python and FastAPI
- React frontend connected to the API
- Data stored in MongoDB

## Tech Stack

- **Backend:** Python, FastAPI
- **Frontend:** React.js, JavaScript, HTML, CSS
- **Database:** MongoDB

## Project Structure

```
BLOG_API/
├── blog_backend/     # Python FastAPI backend
└── frontend/Blog/    # React frontend
```

## How to Run

### 1. Clone the repository

```bash
git clone https://github.com/Tejareddy0921/BLOG_API.git
cd BLOG_API
```

### 2. Start the backend

Make sure MongoDB is running on your machine first.

```bash
cd blog_backend
pip install -r requirements.txt
uvicorn main:app --reload
```

The API runs at `http://localhost:8000`.
Interactive API documentation is available at `http://localhost:8000/docs`.

### 3. Start the frontend

```bash
cd frontend/Blog
npm install
npm start
```

Open the address shown in the terminal in your browser.

## Author

**Bheemireddy Teja Bhanu Prakash Reddy**
[GitHub](https://github.com/Tejareddy0921) | [LinkedIn](https://www.linkedin.com/in/bheemireddyteja-bhanu-prakash-reddy-python)
