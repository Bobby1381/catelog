package com.libraryCatelog.Service.Impl;

import com.libraryCatelog.Repo.BookRepo;
import com.libraryCatelog.Repo.BorrowRepo;
import com.libraryCatelog.Repo.UserRepo;
import com.libraryCatelog.Service.BookService;
import com.libraryCatelog.dtos.Book.BookRequest;
import com.libraryCatelog.dtos.Book.Books;
import com.libraryCatelog.dtos.Book.BorrowBookResponse;
import com.libraryCatelog.model.Book;
import com.libraryCatelog.model.Borrow;
import com.libraryCatelog.model.Status;
import com.libraryCatelog.model.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class BookServiceImpl implements BookService {
    @Autowired
    private BookRepo bookRepo;
    @Autowired
    private UserRepo userRepo;
    @Autowired
    private BorrowRepo borrowRepo;


    @Override
    public List<Books> searchBook(String keyword) {
        List<Book> bookList =
                bookRepo
                        .findByTitleContainingIgnoreCaseOrAuthorContainingIgnoreCaseOrDescriptionContainingIgnoreCase(
                                keyword,
                                keyword,
                                keyword
                        );
        List<Books> books=new ArrayList<>();
        for(Book book:bookList){
            Books books1=new Books();
            books1.setId(book.getId());
            books1.setAuthor(book.getAuthor());
            books1.setDescription(book.getDescription());
            books1.setGenre(book.getGenre());
            books1.setPublisher(book.getPublisher());
            books1.setPublishdate(book.getPublishdate());
            books1.setStatus(book.getStatus());
            books1.setTitle(book.getTitle());
             books.add(books1);
        }
        return books;
    }

    @Override
    public Books getBookById(Long id) {

        Book book = bookRepo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Book not found"));

        Books response = new Books();

        response.setId(book.getId());
        response.setTitle(book.getTitle());
        response.setAuthor(book.getAuthor());
        response.setGenre(book.getGenre());
        response.setDescription(book.getDescription());
        response.setStatus(book.getStatus());

        return response;
    }

    @Override
    public String borrowBook(Long bookId, String username) {
        Book book = bookRepo.findById(bookId)
                .orElseThrow(() ->
                        new RuntimeException("Book not found"));

        if(book.getStatus() == Status.BORROWED){
            throw new RuntimeException("Book already borrowed");
        }

        User user = userRepo.findByUsername(username)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        Borrow borrow = new Borrow();

        borrow.setBook(book);
        borrow.setUser(user);
        borrow.setBorrowdate(LocalDate.now());

        borrowRepo.save(borrow);

        book.setStatus(Status.BORROWED);

        bookRepo.save(book);

        return "Book borrowed successfully";
    }

    @Override
    public List<BorrowBookResponse> getBorrowBooksByUsername(Authentication authentication) {

        String username = authentication.getName();

        List<Borrow> borrowBooks = borrowRepo.findByUserUsername(username);

        List<BorrowBookResponse> responseList = new ArrayList<>();

        for (Borrow borrowBook : borrowBooks) {

            BorrowBookResponse response = new BorrowBookResponse();

            response.setBorrowId(borrowBook.getId());
            response.setBookId(borrowBook.getBook().getId());
            response.setBookTitle(borrowBook.getBook().getTitle());
            response.setAuthor(borrowBook.getBook().getAuthor());
            response.setBorrowDate(borrowBook.getBorrowdate());

            responseList.add(response);
        }

        return responseList;
    }

    @Override
    public Books addBook(BookRequest request) {
        Book book=new Book();
        book.setTitle(request.getTitle());
        book.setAuthor(request.getAuthor());
        book.setGenre(request.getGenre());
        book.setStatus(request.getStatus());
        book.setDescription(request.getDescription());
        book.setPublisher(request.getPublisher());
        book.setPublishdate(request.getPublishdate());
        Book save = bookRepo.save(book);

        Books books=new Books();
        books.setId(save.getId());
        books.setTitle(save.getTitle());
        books.setDescription(save.getDescription());
        books.setGenre(save.getGenre());
        books.setPublishdate(save.getPublishdate());
        books.setStatus(save.getStatus());
        books.setPublisher(save.getPublisher());
        books.setAuthor(save.getAuthor());

        return books;
    }
}
