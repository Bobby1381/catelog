package com.libraryCatelog.dtos.Book;

import com.libraryCatelog.model.Status;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@AllArgsConstructor
@NoArgsConstructor

public class Books {
    private Long id;
    private String title;
    private String author;
    private String genre;
    private String description;
    private String publisher;
    private LocalDate publishdate;
    @Enumerated(EnumType.STRING)
    private Status status;
}
