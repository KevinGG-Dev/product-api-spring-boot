package com.github.apiprodutosspring.service.dto;

import java.math.BigDecimal;

/**
 * ProdutoSalvoResponseDto
 */
public record ProdutoSalvoResponseDto(
    String id,
    String nome,
    String descricao,
    BigDecimal preco
) {
    
}
