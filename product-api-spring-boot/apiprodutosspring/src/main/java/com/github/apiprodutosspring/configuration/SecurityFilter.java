package com.github.apiprodutosspring.configuration;

import java.io.IOException;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import com.github.apiprodutosspring.service.AuthService;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class SecurityFilter extends OncePerRequestFilter {

    @Autowired
    private AuthService aService;

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain)
            throws ServletException, IOException {

        final var aAuthToken = request.getHeader("Authorization");

        System.out.println("REQUISIÇÃO ENTROU NO SECURITY FILTER!");
        System.out.println("URI: " + request.getRequestURI());
        System.out.println("MÉTODO: " + request.getMethod());

        if (aAuthToken != null && aAuthToken.startsWith("Bearer ")) {

            final var aToken = aAuthToken.replace("Bearer ", "");

            final var aUsername = this.aService.validarToken(aToken);

            if (!aUsername.isBlank()) {

                final var anUser = this.aService.loadUserByUsername(aUsername);

                final var auth = new UsernamePasswordAuthenticationToken(
                        anUser,
                        null,
                        anUser.getAuthorities());

                SecurityContextHolder.getContext().setAuthentication(auth);
            }
        }

        // Continua o processamento independentemente da existência do token
        filterChain.doFilter(request, response);
    }
}
