package com.github.apiprodutosspring.exceptions;

public class LoginException extends RuntimeException{

    public LoginException(String errorMessage) {
        super(errorMessage);
    }
    
}
