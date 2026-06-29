package com.blog.backend.service;

import com.blog.backend.dto.PostDto;
import java.util.List;

public interface PostService {
    PostDto createPost(Long userId, PostDto postDto);
    PostDto getPostById(Long id);
    List<PostDto> getAllPosts();
    List<PostDto> getPostsByUsername(String username);
    PostDto updatePost(Long id, PostDto postDto);
    void deletePost(Long id);
}
