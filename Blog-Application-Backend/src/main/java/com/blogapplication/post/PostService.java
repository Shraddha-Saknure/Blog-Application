package com.blogapplication.post;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class PostService {
    private final PostRepository postRepository;

    public PostService(PostRepository postRepository) {
        this.postRepository = postRepository;
    }

    @Transactional(readOnly = true)
    public List<PostResponse> findAll() {
        return postRepository.findAllByOrderByCreatedAtDescIdDesc()
                .stream()
                .map(PostResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public PostResponse findById(Long id) {
        return PostResponse.from(requirePost(id));
    }

    public PostResponse create(PostRequest request) {
        Post post = new Post(
                request.title().trim(),
                request.content(),
                request.author().trim()
        );
        return PostResponse.from(postRepository.save(post));
    }

    public PostResponse update(Long id, PostRequest request) {
        Post post = requirePost(id);
        post.update(request.title().trim(), request.content(), request.author().trim());
        return PostResponse.from(postRepository.save(post));
    }

    public void delete(Long id) {
        postRepository.delete(requirePost(id));
    }

    private Post requirePost(Long id) {
        return postRepository.findById(id).orElseThrow(() -> new PostNotFoundException(id));
    }
}
