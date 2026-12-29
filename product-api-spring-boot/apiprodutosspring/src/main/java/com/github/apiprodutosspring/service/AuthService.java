package com.github.apiprodutosspring.service;

import java.time.Instant;

import org.apache.coyote.BadRequestException;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;
import com.auth0.jwt.exceptions.JWTCreationException;
import com.github.apiprodutosspring.controller.dto.LoginResponse;
import com.github.apiprodutosspring.exceptions.LoginException;
import com.github.apiprodutosspring.model.Usuario;
import com.github.apiprodutosspring.service.dto.LoginRequestDto;

@Service
public class AuthService implements UserDetailsService {

    private String TOKEN_SECRET = "123456";
    private String TOKEN_ISSUER = "product.api";

    Usuario usuarioUnico = new Usuario(
            "nlp@gmail.com",
            "1234");

    public LoginResponse login(LoginRequestDto login) {

        try {

            Usuario usuarioLogado = new Usuario(
                    login.email(), login.password());

            if (!usuarioLogado.getEmail().equals(usuarioUnico.getEmail())
                    || !usuarioLogado.getPassword().equals(usuarioUnico.getPassword())) {
                throw new LoginException("Usuário ou senha inválidos.");
            } else {

                return new LoginResponse(this.createToken(usuarioLogado));
            }

        } catch (Exception e) {
             throw new LoginException("Ocorreu um erro logar: " + e.getMessage());
        }

    }

    public String createToken(Usuario usuario) {

        try {
            var anAlgorithm = Algorithm.HMAC256(TOKEN_SECRET);
            var aToken = JWT.create()
                    .withIssuer(TOKEN_ISSUER)
                    .withSubject(usuario.getEmail())
                    .withExpiresAt(Instant.now().plusSeconds(60 * 60 * 40))
                    .sign(anAlgorithm);

            return aToken;
        } catch (IllegalArgumentException e) {
            throw new IllegalArgumentException(e.getMessage());
        } catch (JWTCreationException e) {
            throw new JWTCreationException(e.getMessage(), null);
        }

    }

    public String validarToken(String aToken) {
        try {
            var anAlgorithm = Algorithm.HMAC256(TOKEN_SECRET);

            var verificador = JWT.require(anAlgorithm)
                    .withIssuer(TOKEN_ISSUER)
                    .build();

            var tokenDecodificado = verificador.verify(aToken);

            var subject = tokenDecodificado.getSubject().toString();

            return subject;
        } catch (Exception e) {
            return "";
        }
    }

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        if (username.equals(this.usuarioUnico.getEmail())) {
            return this.usuarioUnico;
        } else {
            throw new UnsupportedOperationException("Usuario nao encontrado");
        }
    }

}
