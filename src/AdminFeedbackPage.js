import React, { useEffect, useState } from "react";

function AdminFeedbackPage() {

  // ---------------- ADD BOOK STATE ----------------
  const [book, setBook] = useState({
    title: "",
    author: "",
    genre: "",
    description: "",
    publisher: "",
    publishdate: "",
    status: "AVAILABLE"
  });

  // ---------------- SEARCH + LIST ----------------
  const [search, setSearch] = useState("");
  const [books, setBooks] = useState([]);

  const token = localStorage.getItem("token") || "";

  // ---------------- HANDLE INPUT ----------------
  const handleChange = (e) => {
    setBook({
      ...book,
      [e.target.name]: e.target.value
    });
  };

  // ---------------- ADD BOOK ----------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:8080/admin/addbook",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify(book)
        }
      );

      if (response.ok) {
        alert("Book Added Successfully");

        setBook({
          title: "",
          author: "",
          genre: "",
          description: "",
          publisher: "",
          publishdate: "",
          status: "AVAILABLE"
        });

        fetchBooks(); // refresh list
      }

    } catch (error) {
      console.log(error);
    }
  };

  // ---------------- GET ALL BOOKS ----------------
  const fetchBooks = async () => {
    try {
      const res = await fetch("http://localhost:8080/book/all", {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

      const data = await res.json();
      setBooks(data);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // ---------------- SEARCH BOOK ----------------
  const handleSearch = async () => {

    if (!search.trim()) {
      fetchBooks();
      return;
    }

    try {
      const res = await fetch(
        `http://localhost:8080/admin/search?keyword=${search}`,
        {
          headers: {
            "Authorization": `Bearer ${token}`
          }
        }
      );

      const text = await res.text();
      const data = text ? JSON.parse(text) : [];

      setBooks(data);

    } catch (error) {
      console.log(error);
    }
  };

  // ---------------- DELETE BOOK ----------------
  const handleDelete = async (id) => {
    try {
      const res = await fetch(
        `http://localhost:8080/admin/deletebook/${id}`,
        {
          method: "DELETE",
          headers: {
            "Authorization": `Bearer ${token}`
          }
        }
      );

      if (res.ok) {
        alert("Deleted");
        setBooks(books.filter(b => b.id !== id));
      }

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>

      {/* TITLE */}
      <h1 style={{ textAlign: "center", color: "blue" }}>
        Admin Panel Management System
      </h1>

      <hr />

      {/* ---------------- SEARCH BAR ---------------- */}
     

      {/* ---------------- ADD BOOK FORM ---------------- */}
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          width: "80%",
          margin: "20px auto",
          gap: "10px"
        }}
      >

        <input name="title" value={book.title} onChange={handleChange} placeholder="Title" />
        <input name="author" value={book.author} onChange={handleChange} placeholder="Author" />
        <input name="genre" value={book.genre} onChange={handleChange} placeholder="Genre" />
        <textarea name="description" value={book.description} onChange={handleChange} placeholder="Description" />
        <input name="publisher" value={book.publisher} onChange={handleChange} placeholder="Publisher" />
        <input type="date" name="publishdate" value={book.publishdate} onChange={handleChange} />

        <select name="status" value={book.status} onChange={handleChange}>
          <option value="AVAILABLE">AVAILABLE</option>
          <option value="BORROWED">BORROWED</option>
        </select>

        <button
          type="submit"
          style={{
            padding: "10px",
            backgroundColor: "green",
            color: "white"
          }}
        >
          Add Book
        </button>

      </form>
       <div style={{ display: "flex", justifyContent: "center" }}>

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search books..."
          style={{ width: "300px", height: "35px" }}
        />

        <button
          onClick={handleSearch}
          style={{
            marginLeft: "10px",
            backgroundColor: "blue",
            color: "white"
          }}
        >
          Search
        </button>


      </div>

      {/* ---------------- BOOK LIST ---------------- */}
      <div style={{
        display: "flex",
        flexWrap: "wrap",
        marginTop: "30px"
      }}>

        {
          books.map((b) => (
            <div key={b.id}
              style={{
                border: "1px solid gray",
                padding: "10px",
                margin: "10px",
                width: "220px"
              }}
            >
              <h3>{b.title}</h3>
              <p>{b.author}</p>
              <p>{b.genre}</p>
              <p>{b.status}</p>

              <button
                onClick={() => handleDelete(b.id)}
                style={{
                  width: "100%",
                  backgroundColor: "red",
                  color: "white"
                }}
              >
                Delete
              </button>

            </div>
          ))
        }

      </div>

    </div>
  );
}

export default AdminFeedbackPage;