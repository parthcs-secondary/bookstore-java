package com.bookstore.bookstore.controller;

import com.bookstore.bookstore.Repository.UsersRepository;
import com.bookstore.bookstore.model.Users;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UsersController {
    @Autowired
    private UsersRepository UsersRepository;
    @GetMapping
    public List<Users> getAllUsers() {
        return UsersRepository.findAll();
    }

    @GetMapping("/{id}")
    public Optional<Users> getUsersById(@PathVariable Long id) {
        return UsersRepository.findById(id);
    }

    @PostMapping
    public Users createUsers(@RequestBody Users Users) {
        return UsersRepository.save(Users);
    }

    @PutMapping("/{id}")
    public Users updateUsers(@PathVariable Long id, @RequestBody Users updatedUsers) {
        return UsersRepository.findById(id)
                .map(Users -> {
                    Users.setUsername(updatedUsers.getUsername());
                    Users.setEmail(updatedUsers.getEmail());
                    return UsersRepository.save(Users);
                })
                .orElseGet(() -> {
                    updatedUsers.setId(id);
                    return UsersRepository.save(updatedUsers);
                });
    }

    @DeleteMapping("/{id}")
    public void deleteUsers(@PathVariable Long id) {
        UsersRepository.deleteById(id);
    }



}
