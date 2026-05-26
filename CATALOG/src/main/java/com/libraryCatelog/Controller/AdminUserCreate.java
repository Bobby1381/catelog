package com.libraryCatelog.Controller;

import com.libraryCatelog.Service.BookService;
import com.libraryCatelog.Service.UserService;
import com.libraryCatelog.dtos.Book.BookRequest;
import com.libraryCatelog.dtos.Book.Books;
import com.libraryCatelog.dtos.adminDto.AllUsersResponse;
import com.libraryCatelog.dtos.adminDto.NewUserByAdmin;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/admin")
@CrossOrigin(origins = "http://localhost:3000")
public class AdminUserCreate {
    @Autowired
    private UserService userService;
    @Autowired
    private BookService bookService;

    @GetMapping("/search")
    public ResponseEntity<List<Books>> searchBook(
            @RequestParam String keyword){

        List<Books> books = bookService.searchBook(keyword);

        return new ResponseEntity<>(books, HttpStatus.OK);}
    @PostMapping("/newuser")
    public ResponseEntity<AllUsersResponse> createUserByAdmin(@RequestBody NewUserByAdmin request){
        AllUsersResponse response=userService.newUserByAdmin(request);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @GetMapping("/allUsers")
    public ResponseEntity<List<AllUsersResponse>>allusers(){
        List<AllUsersResponse> all=userService.getAllUsers();
        return  new ResponseEntity<>(all,HttpStatus.OK);
    }

    @PutMapping("/edit/{id}")
    public ResponseEntity<AllUsersResponse>updateUser(@RequestBody NewUserByAdmin request,@PathVariable Long id){
        AllUsersResponse response=userService.updatUser(request,id);
        return new ResponseEntity<>(response,HttpStatus.OK);
    }
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String>delete(@PathVariable Long id){
        userService.delete(id);
        return new ResponseEntity<>("User deleted",HttpStatus.OK);
    }
    @PostMapping("/addbook")
    public ResponseEntity<Books>createBook(@RequestBody BookRequest request){
        Books response=bookService.addBook(request);
        return new ResponseEntity<>(response,HttpStatus.CREATED);
    }
}
