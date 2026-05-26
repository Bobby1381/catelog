package com.libraryCatelog.dtos.Book;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class BorrowBookResponse {

    private Long borrowId;
    private Long bookId;
    private String bookTitle;
    private String author;
    private LocalDate borrowDate;
}