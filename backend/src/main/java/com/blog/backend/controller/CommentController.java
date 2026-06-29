package com.blog.backend.controller;

import com.blog.backend.dto.CommentDto;
import com.blog.backend.service.CommentService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class CommentController {

    private final CommentService commentService;

    public CommentController(CommentService commentService) {
        this.commentService = commentService;
    }

    // CREATE a comment on a specific post by a specific user
    // HTTP POST: http://localhost:8080/api/posts/1/comments/user/2
    @PostMapping("/posts/{postId}/comments/user/{userId}")
    public ResponseEntity<CommentDto> createComment(
            @PathVariable("postId") Long postId,
            @PathVariable("userId") Long userId,
            @RequestBody CommentDto commentDto) {
        
        CommentDto createdComment = commentService.createComment(postId, userId, commentDto);
        return new ResponseEntity<>(createdComment, HttpStatus.CREATED);
    }

    // GET all comments for a specific post
    // HTTP GET: http://localhost:8080/api/posts/1/comments
    @GetMapping("/posts/{postId}/comments")
    public ResponseEntity<List<CommentDto>> getCommentsByPostId(@PathVariable("postId") Long postId) {
        List<CommentDto> comments = commentService.getCommentsByPostId(postId);
        return ResponseEntity.ok(comments);
    }

    // DELETE a comment
    // HTTP DELETE: http://localhost:8080/api/comments/1
    @DeleteMapping("/comments/{commentId}")
    public ResponseEntity<String> deleteComment(@PathVariable("commentId") Long commentId) {
        commentService.deleteComment(commentId);
        return ResponseEntity.ok("Comment deleted successfully");
    }
}
