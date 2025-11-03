package com.hms.hospitalbackend.controller;

import com.hms.hospitalbackend.model.User;
import com.hms.hospitalbackend.repository.UserRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    private final UserRepository userRepository;

    public UserController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // ✅ Get all doctors
    @GetMapping("/doctors")
    public List<User> getAllDoctors() {
        return userRepository.findByRole("DOCTOR");
    }

    // ✅ Get all patients
    @GetMapping("/patients")
    public List<User> getAllPatients() {
        return userRepository.findByRole("PATIENT");
    }

    // ✅ Get user by ID (for profile)
    @GetMapping("/{id}")
    public User getUserById(@PathVariable Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    // ✅ Update profile (basic)
    @PutMapping("/{id}")
    public User updateUser(@PathVariable Long id, @RequestBody User updatedUser) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setFullName(updatedUser.getFullName());
        user.setEmail(updatedUser.getEmail());
        return userRepository.save(user);
    }

    // ✅ Delete user (for admin use later)
    @DeleteMapping("/{id}")
    public void deleteUser(@PathVariable Long id) {
        userRepository.deleteById(id);
    }
}