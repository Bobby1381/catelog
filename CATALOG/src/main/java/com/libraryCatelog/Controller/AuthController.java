package com.libraryCatelog.Controller;

import com.libraryCatelog.Service.UserService;
import com.libraryCatelog.dtos.userDto.LoginRequest;
import com.libraryCatelog.dtos.userDto.LoginResponse;
import com.libraryCatelog.dtos.userDto.UserRequest;
import com.libraryCatelog.dtos.userDto.UserResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {
    @Autowired
    private UserService userService;

    @PostMapping("/register")
    public ResponseEntity<UserResponse>register(@RequestBody UserRequest request){
        UserResponse register = userService.register(request);
        return new ResponseEntity<>(register, HttpStatus.CREATED);

    }
    @PostMapping("/login")
    public ResponseEntity<LoginResponse>login(@RequestBody LoginRequest request){
        LoginResponse loginResponse=userService.login(request);
        return new ResponseEntity<>(loginResponse,HttpStatus.OK);
    }

}
