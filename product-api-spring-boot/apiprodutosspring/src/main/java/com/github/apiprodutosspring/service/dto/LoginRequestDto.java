package com.github.apiprodutosspring.service.dto;

public record LoginRequestDto(
    String email,
    String password
) {
    
}
