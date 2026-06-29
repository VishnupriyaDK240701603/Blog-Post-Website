package com.blog.backend.config;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

/**
 * SPA fallback — forwards client-side routes to index.html
 * so React Router can handle them. Only catches specific
 * known frontend routes, never interferes with /api/*.
 */
@Controller
public class SpaWebConfig {

    @GetMapping({
        "/login",
        "/register",
        "/feed",
        "/me",
        "/posts/{path:[\\w-]+}",
        "/posts/{id}/edit",
        "/profile/{username}"
    })
    public String forwardToReact() {
        return "forward:/index.html";
    }
}
