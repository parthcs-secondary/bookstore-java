package com.bookstore.bookstore.Repository;

import com.bookstore.bookstore.model.Users;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UsersRepository extends JpaRepository<Users, Long> {
}
