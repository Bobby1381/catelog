package com.libraryCatelog.dtos.adminDto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AllUsersResponse {
    private Long id;
    private String username;
    private String password;
    private String email;
    private String fullname;
    private String role;

}
