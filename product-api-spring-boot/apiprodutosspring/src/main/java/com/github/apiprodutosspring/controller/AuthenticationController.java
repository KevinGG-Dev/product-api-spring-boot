package com.github.apiprodutosspring.controller;

import org.apache.coyote.BadRequestException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.github.apiprodutosspring.controller.dto.LoginResponse;
import com.github.apiprodutosspring.controller.dto.ValidateRequestDto;
import com.github.apiprodutosspring.controller.dto.ValidateResponseDto;
import com.github.apiprodutosspring.model.Usuario;
import com.github.apiprodutosspring.service.AuthService;
import com.github.apiprodutosspring.service.dto.LoginRequestDto;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/auth")
public class AuthenticationController {

    @Autowired
    private AuthService authService;

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(
            @RequestBody LoginRequestDto user) {

        LoginResponse response = authService.login(user);

        return ResponseEntity.ok().body(response);
    }

    @PostMapping("/validate")
    public ResponseEntity<ValidateResponseDto> validate(
            @RequestBody @Valid ValidateRequestDto input) {

        var aServiceOutput = authService.validarToken(input.token());

        var isValid = false;

        if (!aServiceOutput.isBlank()) {
            isValid = true;
        }

        return ResponseEntity.ok().body(new ValidateResponseDto(isValid));

    }

}
