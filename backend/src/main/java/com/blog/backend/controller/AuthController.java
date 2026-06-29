package com.blog.backend.controller;

import com.blog.backend.dto.AuthRequest;
import com.blog.backend.security.CustomUserDetailsService;
import com.blog.backend.security.JwtUtil;
import com.blog.backend.security.TokenBlacklistService;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private CustomUserDetailsService userDetailsService;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private TokenBlacklistService blacklistService;

    @Value("${app.jwt.expiration-ms}")
    private int jwtExpirationMs;

    // HTTP POST: http://localhost:8080/api/auth/login
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AuthRequest authRequest, HttpServletResponse response) throws Exception {
        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(authRequest.getUsername(), authRequest.getPassword())
            );
        } catch (BadCredentialsException e) {
            throw new Exception("Incorrect username or password", e);
        }

        final UserDetails userDetails = userDetailsService.loadUserByUsername(authRequest.getUsername());
        final String jwt = jwtUtil.generateToken(userDetails);

        // ✅ FIX 1 (Token Theft): Set JWT as HttpOnly Cookie instead of returning it in body
        Cookie jwtCookie = new Cookie("jwt_token", jwt);
        jwtCookie.setHttpOnly(true);   // JavaScript CANNOT read this cookie
        jwtCookie.setSecure(false);    // Set to TRUE in production (requires HTTPS)
        jwtCookie.setPath("/");        // Cookie is valid for all endpoints
        jwtCookie.setMaxAge(jwtExpirationMs / 1000); // Convert ms to seconds

        response.addCookie(jwtCookie);

        // Return a simple success message, NOT the token itself
        return ResponseEntity.ok(Map.of(
                "message", "Login successful",
                "username", userDetails.getUsername()
        ));
    }

    // HTTP POST: http://localhost:8080/api/auth/logout
    @PostMapping("/logout")
    public ResponseEntity<?> logout(HttpServletRequest request, HttpServletResponse response) {
        String jwt = null;

        // Read the token from the cookie
        if (request.getCookies() != null) {
            for (Cookie cookie : request.getCookies()) {
                if ("jwt_token".equals(cookie.getName())) {
                    jwt = cookie.getValue();
                    break;
                }
            }
        }

        if (jwt != null) {
            // ✅ FIX 2 (Token Replay): Blacklist the token so it can never be used again
            blacklistService.blacklistToken(jwt);
        }

        // Clear the cookie from the browser
        Cookie expiredCookie = new Cookie("jwt_token", null);
        expiredCookie.setHttpOnly(true);
        expiredCookie.setSecure(false);
        expiredCookie.setPath("/");
        expiredCookie.setMaxAge(0); // MaxAge 0 = delete the cookie immediately

        response.addCookie(expiredCookie);
        return ResponseEntity.ok(Map.of("message", "Logged out successfully"));
    }
}
