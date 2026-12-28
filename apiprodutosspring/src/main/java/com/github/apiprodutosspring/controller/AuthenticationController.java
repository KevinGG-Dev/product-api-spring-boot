package com.github.apiprodutosspring.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;

import com.github.apiprodutosspring.controller.dto.ValidateRequestDto;
import com.github.apiprodutosspring.controller.dto.ValidateResponseDto;
import com.github.apiprodutosspring.model.Usuario;
import com.github.apiprodutosspring.service.AuthService;

import jakarta.validation.Valid;

@Controller
@RequestMapping("/auth")
public class AuthenticationController {

    @Autowired
    private AuthService authService;

    @PostMapping("/login")
    public ResponseEntity<String> login(
        @RequestBody @Valid Usuario user) {

            var aToken = authService.createToken(user);

            return ResponseEntity.ok(aToken);

        }


    @PostMapping("/validate")
    public ResponseEntity<ValidateResponseDto> validate(
        @RequestBody @Valid ValidateRequestDto input
    ){

        var aServiceOutput = authService.validarToken(input.token());

        var isValid = false;

        if (!aServiceOutput.isBlank()) {
            isValid = true;
        }

        return ResponseEntity.ok().body(new ValidateResponseDto(isValid));

    }
    
}
