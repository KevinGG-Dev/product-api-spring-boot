package com.github.apiprodutosspring.controller.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

public record ValidateResponseDto(
        @JsonProperty("is_valid")
        boolean isValid) {

}
