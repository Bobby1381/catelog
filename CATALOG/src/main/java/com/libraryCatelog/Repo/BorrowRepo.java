package com.libraryCatelog.Repo;

import com.libraryCatelog.model.Borrow;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BorrowRepo extends JpaRepository<Borrow,Long> {
    List<Borrow> findByUserUsername(String username);
}
