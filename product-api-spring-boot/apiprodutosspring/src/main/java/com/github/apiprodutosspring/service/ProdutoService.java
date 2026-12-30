package com.github.apiprodutosspring.service;

import com.github.apiprodutosspring.exceptions.GlobalHandlerException;
import com.github.apiprodutosspring.model.Produto;
import com.github.apiprodutosspring.repository.ProdutoRepository;
import com.github.apiprodutosspring.service.dto.ProdutoSalvoResponseDto;

import org.jspecify.annotations.NonNull;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;


import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class ProdutoService {

    @Autowired
    private ProdutoRepository produtoRepository;

    public ProdutoService(ProdutoRepository produtoRepository) {
        this.produtoRepository = produtoRepository;
    }

    public ProdutoSalvoResponseDto salvarProduto(@NonNull Produto produto){

           String id = UUID.randomUUID().toString();
           produto.setId(id);
           produtoRepository.save(produto);

            ProdutoSalvoResponseDto aResponse = new ProdutoSalvoResponseDto(
                produto.getId(), produto.getNome(), produto.getDescricao(), produto.getPreco()
            );

           return aResponse;

    }

    public List<ProdutoSalvoResponseDto> listarProdutos(){
        List<Produto> produtos = produtoRepository.findAll();

        List<ProdutoSalvoResponseDto> pLista = produtos.stream()
        .map(a -> new ProdutoSalvoResponseDto(
            a.getId(), a.getNome(), a.getDescricao(), a.getPreco()
        )).collect(Collectors.toList());

        System.out.println(pLista.toString());
        return pLista;
    }

    public Produto getProdutoPorId(String id){
        Optional<Produto> produto = produtoRepository.findById(id);
        return produto.isPresent() ? produto.get() : null;
    }

    public String excluirProduto(String id){
        Produto produtoParaExcluir = produtoRepository.findById(id).get();
        produtoRepository.delete(produtoParaExcluir);
        return "Produto " + produtoParaExcluir.toString() + " removido com sucesso";
    }

    public void atualizarProduto(Produto produto){
        Optional<Produto> produtoAtualizado = produtoRepository.findById(produto.getId());
        if (produtoAtualizado.isPresent()) {
            produtoAtualizado.get().setNome(produto.getNome());
            produtoAtualizado.get().setDescricao(produto.getDescricao());
            produtoAtualizado.get().setPreco(produto.getPreco());
            produtoRepository.save(produtoAtualizado.get());
            System.out.println("Produto: " +  produtoAtualizado.get().toString() + " foi atualizado com sucesso!");
        }else {
            throw new GlobalHandlerException("Erro ao atualizar o produto");
        }
    }
}
