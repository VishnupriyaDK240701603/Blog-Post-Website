package com.blog.backend.controller;

import com.blog.backend.dto.PostDto;
import com.blog.backend.service.PostService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/posts")
public class PostController {

    private final PostService postService;

    public PostController(PostService postService) {
        this.postService = postService;
    }

    // CREATE a post for a specific user
    // HTTP POST: http://localhost:8080/api/posts/user/1
    @PostMapping("/user/{userId}")
    public ResponseEntity<PostDto> createPost(
            @PathVariable("userId") Long userId,
            @RequestBody PostDto postDto) {
        
        PostDto createdPost = postService.createPost(userId, postDto);
        return new ResponseEntity<>(createdPost, HttpStatus.CREATED);
    }

    // GET a single post by ID
    // HTTP GET: http://localhost:8080/api/posts/1
    @GetMapping("/{id}")
    public ResponseEntity<PostDto> getPostById(@PathVariable("id") Long id) {
        PostDto postDto = postService.getPostById(id);
        return ResponseEntity.ok(postDto);
    }

    // GET all posts
    // HTTP GET: http://localhost:8080/api/posts
    @GetMapping
    public ResponseEntity<List<PostDto>> getAllPosts() {
        List<PostDto> posts = postService.getAllPosts();
        return ResponseEntity.ok(posts);
    }

    // GET all posts by a specific user (username)
    // HTTP GET: http://localhost:8080/api/posts/user/john_doe
    @GetMapping("/user/{username}")
    public ResponseEntity<List<PostDto>> getPostsByUsername(@PathVariable("username") String username) {
        List<PostDto> posts = postService.getPostsByUsername(username);
        return ResponseEntity.ok(posts);
    }

    // UPDATE a post
    // HTTP PUT: http://localhost:8080/api/posts/1
    @PutMapping("/{id}")
    public ResponseEntity<PostDto> updatePost(
            @PathVariable("id") Long id,
            @RequestBody PostDto postDto) {
        
        PostDto updatedPost = postService.updatePost(id, postDto);
        return ResponseEntity.ok(updatedPost);
    }

    // DELETE a post
    // HTTP DELETE: http://localhost:8080/api/posts/1
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deletePost(@PathVariable("id") Long id) {
        postService.deletePost(id);
        return ResponseEntity.ok("Post deleted successfully");
    }
}
