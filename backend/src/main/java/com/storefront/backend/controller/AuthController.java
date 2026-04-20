package com.storefront.backend.controller;

import com.storefront.backend.dto.auth.ChangePasswordRequest;
import com.storefront.backend.dto.auth.LoginRequest;
import com.storefront.backend.dto.auth.LoginResponse;
import com.storefront.backend.dto.auth.RegisterRequest;
import com.storefront.backend.dto.common.ApiMessage;
import com.storefront.backend.dto.user.UserResponse;
import com.storefront.backend.entity.User;
import com.storefront.backend.exception.BadRequestException;
import com.storefront.backend.exception.ResourceNotFoundException;
import com.storefront.backend.service.UserService;
import com.storefront.backend.util.JwtUtil;
import jakarta.validation.Valid;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private static final Logger log = LoggerFactory.getLogger(AuthController.class);

    private final UserService userService;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AuthController(UserService userService, PasswordEncoder passwordEncoder, JwtUtil jwtUtil) {
        this.userService = userService;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    @PostMapping("/register")
    public ResponseEntity<UserResponse> register(@Valid @RequestBody RegisterRequest request) {
        if (userService.getUserByEmail(request.getEmail()).isPresent()) {
            throw new BadRequestException("User with this email already exists");
        }
        if (userService.getUserByUsername(request.getUsername()).isPresent()) {
            throw new BadRequestException("Username already taken");
        }

        User user = new User(request.getUsername(), request.getEmail(), request.getPassword());
        User saved = userService.saveUser(user);

        log.info("Registered new user id={} username={}", saved.getId(), saved.getUsername());
        return ResponseEntity.status(HttpStatus.CREATED).body(UserResponse.from(saved));
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@Valid @RequestBody LoginRequest request) {
        User user = userService.getUserByEmail(request.getEmail())
                .orElseThrow(() -> new BadRequestException("Invalid credentials"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new BadRequestException("Invalid credentials");
        }

        String token = jwtUtil.generateToken(user.getUsername());
        log.debug("Issued JWT for user id={}", user.getId());

        return ResponseEntity.ok(new LoginResponse(token, UserResponse.from(user)));
    }

    @PostMapping("/change-password")
    public ResponseEntity<ApiMessage> changePassword(@Valid @RequestBody ChangePasswordRequest request) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !(auth.getPrincipal() instanceof UserDetails principal)) {
            throw new BadRequestException("Authentication required");
        }

        User user = userService.getUserByUsername(principal.getUsername())
                .orElseThrow(() -> new ResourceNotFoundException("User", principal.getUsername()));

        if (!passwordEncoder.matches(request.getCurrentPassword(), user.getPassword())) {
            throw new BadRequestException("Current password is incorrect");
        }

        user.setPassword(request.getNewPassword());
        userService.saveUser(user);
        return ResponseEntity.ok(ApiMessage.of("Password changed successfully"));
    }

    @GetMapping("/check-email")
    public ResponseEntity<Map<String, Boolean>> checkEmail(@RequestParam String email) {
        return ResponseEntity.ok(Map.of("exists", userService.getUserByEmail(email).isPresent()));
    }

    @GetMapping("/check-username")
    public ResponseEntity<Map<String, Boolean>> checkUsername(@RequestParam String username) {
        return ResponseEntity.ok(Map.of("exists", userService.getUserByUsername(username).isPresent()));
    }

    @GetMapping("/health")
    public ResponseEntity<ApiMessage> health() {
        return ResponseEntity.ok(ApiMessage.of("Backend is running"));
    }
}
