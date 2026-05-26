package com.libraryCatelog.Service;

import com.libraryCatelog.dtos.Book.BookRequest;
import com.libraryCatelog.dtos.Book.Books;
import com.libraryCatelog.dtos.Book.BorrowBookResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;

import java.util.List;

public interface BookService {

    List<Books> searchBook(String keyword);

    Books getBookById(Long id);

    String borrowBook(Long bookId, String username);

    List<BorrowBookResponse> getBorrowBooksByUsername(Authentication authentication);

    Books addBook(BookRequest request);
}
