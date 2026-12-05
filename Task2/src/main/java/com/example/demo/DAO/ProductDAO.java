
package com.example.demo.DAO;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Repository;

import com.example.demo.Entity.ProductEntity;
import com.example.demo.Repository.ProductRepository;

@Repository
public class ProductDAO {

    private final ProductRepository repository;

    public ProductDAO(ProductRepository repository) {
        this.repository = repository;
    }

    public ProductEntity save(ProductEntity product) {
        return repository.save(product);
    }

    public List<ProductEntity> getAll() {
        return repository.findAll();
    }

    public Optional<ProductEntity> getById(Long id) {
        return repository.findById(id);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}
