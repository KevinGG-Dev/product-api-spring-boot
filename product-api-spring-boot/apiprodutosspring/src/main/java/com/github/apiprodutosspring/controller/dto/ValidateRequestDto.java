package com.github.apiprodutosspring.controller.dto;

import jakarta.validation.constraints.NotBlank;

public record ValidateRequestDto(
    @NotBlank(message = "O token não pode ser null") String token
) {
    
}
