package com.blog.backend.repository;

import com.blog.backend.entity.Post;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PostRepository extends JpaRepository<Post, Long> {

    // Custom query method to find all posts by a specific user's ID
    List<Post> findByAuthorId(Long authorId);
}
