import React from 'react'
import { useState } from 'react'

function UserPage() {

  const [search, setSearch] = useState("");
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);

  // Pagination State

  const [currentPage, setCurrentPage] = useState(1);

  const booksPerPage = 1;

  // Pagination Logic

  const lastIndex = currentPage * booksPerPage;

  const firstIndex = lastIndex - booksPerPage;

  const currentBooks = books.slice(firstIndex, lastIndex);

  const totalPages = Math.ceil(books.length / booksPerPage);

  // Search API

  const handleSearch = async () => {

    const token = localStorage.getItem("token");

    try {

      const response = await fetch(
        `http://localhost:8080/book/search?keyword=${search}`,
        {
          method: "GET",

          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      setBooks(data);

      // Reset Page

      setCurrentPage(1);

    } catch (error) {

      console.log(error);
    }
  };

  // Borrow API

  const handleBorrow = async (bookId) => {

    const token = localStorage.getItem("token");

    try {

      const response = await fetch(
        `http://localhost:8080/borrow/${bookId}`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          }
        }
      );

      if (response.ok) {

        alert("Book Borrowed Successfully");

        // Update Selected Book

        setSelectedBook({
          ...selectedBook,
          status: "BORROWED"
        });

        // Update Books List

        const updatedBooks = books.map((book) =>

          book.id === bookId
            ? { ...book, status: "BORROWED" }
            : book
        );

        setBooks(updatedBooks);

      } else {

        alert("Book Not Available");
      }

    } catch (error) {

      console.log(error);
    }
  };

  return (
    <>

      <h1 style={{
        textAlign: "center",
        color: "blue"
      }}>
        Library System
      </h1>

      {/* Search */}

      <div style={{
        display: "flex",
        justifyContent: "center"
      }}>

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder='search title/book/description'
          style={{
            height: "20px",
            width: "300px",
            borderRadius: "5px"
          }}
        />

        <button
          style={{ marginLeft: "10px" }}
          onClick={handleSearch}
        >
          Search
        </button>

      </div>

      {/* Books */}

      <div style={{
        display: "flex",
        flexWrap: "wrap",
        marginTop: "20px"
      }}>

        {
          currentBooks.map((book) => (

            <div
              key={book.id}

              onClick={() => setSelectedBook(book)}

              style={{
                cursor: "pointer",
                height: "250px",
                width: "250px",
                border: "1px solid gray",
                padding: "10px",
                margin: "10px",
                borderRadius: "5px"
              }}
            >

              <h3>Title: {book.title}</h3>

              <p>Author: {book.author}</p>

              <p>Genre: {book.genre}</p>

              <p>Status: {book.status}</p>

            </div>
          ))
        }

      </div>

      {/* Pagination */}

      {
        books.length > 0 && (

          <div style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            marginTop: "20px"
          }}>

            <button
              disabled={currentPage === 1}

              onClick={() => setCurrentPage(currentPage - 1)}

              style={{
                padding: "8px",
                marginRight: "10px"
              }}
            >
              Prev
            </button>

            <span>
              Page {currentPage} of {totalPages}
            </span>

            <button
              disabled={currentPage === totalPages}

              onClick={() => setCurrentPage(currentPage + 1)}

              style={{
                padding: "8px",
                marginLeft: "10px"
              }}
            >
              Next
            </button>

          </div>
        )
      }

      {/* Selected Book Details */}

      {
        selectedBook && (

          <div style={{
            marginTop: "40px",
            border: "2px solid blue",
            padding: "20px",
            borderRadius: "10px"
          }}>

            <h2>Book Details</h2>

            <h3>Title: {selectedBook.title}</h3>

            <p>Author: {selectedBook.author}</p>

            <p>Genre: {selectedBook.genre}</p>

            <p>Status: {selectedBook.status}</p>

            <p>Description: {selectedBook.description}</p>

            {/* Borrow Button */}

            {
              selectedBook.status === "AVAILABLE" ? (

                <button
                  onClick={() => handleBorrow(selectedBook.id)}

                  style={{
                    backgroundColor: "blue",
                    color: "white",
                    border: "none",
                    padding: "10px",
                    borderRadius: "5px",
                    cursor: "pointer"
                  }}
                >
                  Borrow
                </button>

              ) : (

                <button
                  disabled

                  style={{
                    backgroundColor: "gray",
                    color: "white",
                    border: "none",
                    padding: "10px",
                    borderRadius: "5px"
                  }}
                >
                  Not Available
                </button>

              )
            }

          </div>
        )
      }

    </>
  )
}

export default UserPage