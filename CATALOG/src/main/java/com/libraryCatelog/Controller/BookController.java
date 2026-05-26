package com.libraryCatelog.Controller;

import com.libraryCatelog.Repo.UserRepo;
import com.libraryCatelog.Service.BookService;
import com.libraryCatelog.dtos.Book.Books;
import com.libraryCatelog.dtos.Book.BorrowBookResponse;
import com.libraryCatelog.dtos.userDto.ProfileResponse;
import com.libraryCatelog.dtos.userDto.UserResponse;
import com.libraryCatelog.exception.ResourceNotFoundException;
import com.libraryCatelog.model.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/book")
@CrossOrigin(origins = "http://localhost:3000")
public class BookController {
    @Autowired
    private BookService bookService;
    @Autowired
    private UserRepo userRepo;
    @GetMapping("/search")
    public ResponseEntity<List<Books>> searchBook(
            @RequestParam String keyword){

        List<Books> books = bookService.searchBook(keyword);

        return new ResponseEntity<>(books, HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Books> getBook(
            @PathVariable Long id){

        Books books = bookService.getBookById(id);

        return new ResponseEntity<>(books, HttpStatus.OK);
    }

    @PostMapping("/borrow/{bookId}")
    public ResponseEntity<String> borrowBook(
            @PathVariable Long bookId,
            Authentication authentication){

        String response = bookService.borrowBook(bookId, authentication.getName());

        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    @GetMapping("/my-borrow-books")
    public ResponseEntity<List<BorrowBookResponse>> getMyBorrowBooks(
            Authentication authentication) {

        return ResponseEntity.ok(
                bookService.getBorrowBooksByUsername(authentication)
        );
    }
    @GetMapping("/profile")
    public ResponseEntity<ProfileResponse>getprofile(Authentication authentication){
        User user = userRepo.findByUsername(authentication.getName()).orElseThrow(()->new ResourceNotFoundException("Not found users"));
        ProfileResponse profileResponse=new ProfileResponse();
        profileResponse.setEmail(user.getEmail());
        profileResponse.setUsername(user.getUsername());

        return new ResponseEntity<>(profileResponse,HttpStatus.OK);
    }

}
