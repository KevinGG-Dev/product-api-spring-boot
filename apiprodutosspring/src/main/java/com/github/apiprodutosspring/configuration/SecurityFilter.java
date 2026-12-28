package com.github.apiprodutosspring.configuration;

import java.io.IOException;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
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
    private AuthService authService;

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain)
            throws ServletException, IOException {
                
        var aAuthToken = request.getHeader("Authorization");

        if (aAuthToken != null) {

            var aToken = aAuthToken.replace("Bearer ", "");

            var aUsername = this.authService.validarToken(aToken);

            var anUser = this.authService.loadUserByUsername(aUsername);

            var auth = new UsernamePasswordAuthenticationToken(
                anUser,
                null,
                anUser.getAuthorities()
            );

            SecurityContextHolder.getContext().setAuthentication(auth);

            filterChain.doFilter(request, response);
            
        }

        throw new UnsupportedOperationException("Unimplemented method 'doFilterInternal'");
    }

}
