package com.excelr.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.excelr.entity.User;
import com.excelr.repo.UserRepository;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepo;

    public User createUser(User user) { return userRepo.save(user); }

    public List<User> getAllUsers() { return userRepo.findAll(); }

    public User getUser(Long id) { return userRepo.findById(id).orElseThrow(() -> new RuntimeException("User not found")); }

    public User updateUser(Long id, User u) {
        User user = getUser(id);
        user.setName(u.getName());
        user.setEmail(u.getEmail());
        user.setPassword(u.getPassword());
        user.setRole(u.getRole());
        return userRepo.save(user);
    }

    public void deleteUser(Long id) { userRepo.delete(getUser(id)); }
}