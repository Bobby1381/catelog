package com.libraryCatelog.exception;

import lombok.Data;
import org.springframework.http.HttpStatus;
@Data
public class ResourceNotFoundException extends RuntimeException{

    private String message;
    private HttpStatus status;


    public ResourceNotFoundException(String message) {
        super(message);
        this.status=HttpStatus.NOT_FOUND;
    }
}
