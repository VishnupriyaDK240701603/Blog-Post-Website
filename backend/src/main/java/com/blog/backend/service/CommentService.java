package com.blog.backend.service;

import com.blog.backend.dto.CommentDto;
import java.util.List;

public interface CommentService {
    CommentDto createComment(Long postId, Long userId, CommentDto commentDto);
    List<CommentDto> getCommentsByPostId(Long postId);
    void deleteComment(Long commentId);
}
