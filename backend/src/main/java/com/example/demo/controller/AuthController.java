package com.example.demo.controller;

import com.example.demo.dto.LoginRequest;
import com.example.demo.entity.User;
import com.example.demo.service.AuthService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@CrossOrigin
public class AuthController {

    private final AuthService service;

    public AuthController(AuthService service) {
        this.service = service;
    }

    // signup API
    @PostMapping("/signup")
    public User signup(@RequestBody User user){
        return service.signup(user);
    }

    // login API
    @PostMapping("/login")
    public User login(@RequestBody LoginRequest request){
        return service.login(request);
    }

    // get user by id
    @GetMapping("/{id}")
    public User getUser(@PathVariable Long id){
        return service.getUserById(id);
    }
}