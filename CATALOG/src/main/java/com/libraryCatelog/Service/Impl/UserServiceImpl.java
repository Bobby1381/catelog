package com.libraryCatelog.Service.Impl;

import com.libraryCatelog.Config.JwtUtils;
import com.libraryCatelog.Repo.UserRepo;
import com.libraryCatelog.Service.UserService;
import com.libraryCatelog.dtos.adminDto.AllUsersResponse;
import com.libraryCatelog.dtos.adminDto.NewUserByAdmin;
import com.libraryCatelog.dtos.userDto.LoginRequest;
import com.libraryCatelog.dtos.userDto.LoginResponse;
import com.libraryCatelog.dtos.userDto.UserRequest;
import com.libraryCatelog.dtos.userDto.UserResponse;
import com.libraryCatelog.exception.ResourceNotFoundException;
import com.libraryCatelog.model.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class UserServiceImpl implements UserService {
    @Autowired
    private PasswordEncoder passwordEncoder;
    @Autowired
    private UserRepo userRepo;
    @Autowired
    AuthenticationManager authenticationManager;
    @Autowired
    JwtUtils jwtUtils;


    @Override
    public UserResponse register(UserRequest request) {
        User user=new User();
        user.setUsername(request.getUsername());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setEmail(request.getEmail());
        user.setFullname(request.getFullname());
        user.setRole("ROLE_USER");
        User save = userRepo.save(user);

        UserResponse userResponse=new UserResponse();
        userResponse.setId(save.getId());
        userResponse.setUsername(save.getUsername());
        userResponse.setPassword(save.getPassword());
        userResponse.setEmail(save.getEmail());
        userResponse.setRole(save.getRole());
        userResponse.setFullname(save.getFullname());


        return userResponse;
    }

    @Override
    public LoginResponse login(LoginRequest request) {
        Authentication authenticate = authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(request.getUsername(), request.getPassword()));
        UserDetails userDetails = (UserDetails) authenticate.getPrincipal();
        String role=userDetails.getAuthorities().iterator().next().getAuthority();
        String token= jwtUtils.generateToken(userDetails);
        LoginResponse loginResponse=new LoginResponse();
        loginResponse.setRole(role);
        loginResponse.setToken(token);

        return loginResponse;
    }

    @Override
    public AllUsersResponse newUserByAdmin(NewUserByAdmin request) {
        User user=new User();
        user.setUsername(request.getUsername());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setFullname(request.getFullname());
        user.setEmail(request.getEmail());
        user.setRole(request.getRole());

        User save = userRepo.save(user);
        AllUsersResponse response=new AllUsersResponse();
        response.setId(save.getId());
        response.setUsername(save.getUsername());
        response.setEmail(save.getEmail());
        response.setPassword(save.getPassword());
        response.setRole(save.getRole());
        response.setFullname(save.getFullname());

        return response;
    }

    @Override
    public List<AllUsersResponse> getAllUsers() {
        List<User> all = userRepo.findAll();
        List<AllUsersResponse> allusers=new ArrayList<>();
        all.stream().map(user -> {
            AllUsersResponse allUsersResponse=new AllUsersResponse();
            allUsersResponse.setId(user.getId());
            allUsersResponse.setUsername(user.getUsername());
            allUsersResponse.setPassword(user.getPassword());
            allUsersResponse.setEmail(user.getEmail());
            allUsersResponse.setRole(user.getRole());
            allUsersResponse.setFullname(user.getFullname());
            return allusers.add(allUsersResponse);
        }).toList();

        return allusers;
    }



    @Override
    public AllUsersResponse updatUser(NewUserByAdmin request, Long id) {

        User user = userRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        user.setUsername(request.getUsername());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setEmail(request.getEmail());
        user.setFullname(request.getFullname());
        user.setRole(request.getRole());

        User save = userRepo.save(user);

        AllUsersResponse response = new AllUsersResponse();

        response.setId(save.getId());
        response.setUsername(save.getUsername());
        response.setPassword(save.getPassword());
        response.setEmail(save.getEmail());
        response.setRole(save.getRole());
        response.setFullname(save.getFullname());

        return response;
    }

    @Override
    public void delete(Long id) {
        User user=userRepo.findById(id).orElseThrow(()->new ResourceNotFoundException("Not Found User"));
        userRepo.delete(user);
    }

}
