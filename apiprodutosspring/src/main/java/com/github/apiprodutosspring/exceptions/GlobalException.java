package com.github.apiprodutosspring.exceptions;

import java.time.LocalDateTime;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;

import com.github.apiprodutosspring.model.Excecao;

import jakarta.servlet.http.HttpServletRequest;

@ControllerAdvice
public class GlobalException {

  @ExceptionHandler(LoginException.class)
  public ResponseEntity<Excecao> credentialsNotFound(LoginException e, HttpServletRequest request) {
    Excecao err = new Excecao();
    err.setDate(LocalDateTime.now());
    err.setErrorCode(HttpStatus.UNAUTHORIZED.value());
    err.setErrorDescription("Usuário e senha inválidos ou não encontrados.");
    err.setErrorMessage(e.getMessage());
    err.setPath(request.getRequestURI());
    return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(err);
  }
}