package com.libraryCatelog.Service;

import com.libraryCatelog.dtos.adminDto.AllUsersResponse;
import com.libraryCatelog.dtos.adminDto.NewUserByAdmin;
import com.libraryCatelog.dtos.userDto.LoginRequest;
import com.libraryCatelog.dtos.userDto.LoginResponse;
import com.libraryCatelog.dtos.userDto.UserRequest;
import com.libraryCatelog.dtos.userDto.UserResponse;

import java.util.List;

public interface UserService {
    UserResponse register(UserRequest request);

    LoginResponse login(LoginRequest request);

    AllUsersResponse newUserByAdmin(NewUserByAdmin request);

    List<AllUsersResponse> getAllUsers();




    AllUsersResponse updatUser(NewUserByAdmin request, Long id);

    void delete(Long id);
}
