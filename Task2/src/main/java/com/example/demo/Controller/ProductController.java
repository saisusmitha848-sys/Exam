
package com.example.demo.Controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.demo.Model.ProductModel;
import com.example.demo.Service.ProductService;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "*")
public class ProductController {

    private final ProductService service;

    public ProductController(ProductService service) {
        this.service = service;
    }

    // POST - Add Product
    @PostMapping
    public ResponseEntity<ProductModel> addProduct(
            @RequestBody ProductModel product) {

        return ResponseEntity.ok(service.addProduct(product));
    }

    // GET - Get All Products
    @GetMapping
    public ResponseEntity<List<ProductModel>> getAllProducts() {

        return ResponseEntity.ok(service.getAllProducts());
    }

    // GET - Get Product By ID
    @GetMapping("/{id}")
    public ResponseEntity<ProductModel> getProductById(
            @PathVariable Long id) {

        try {
            return ResponseEntity.ok(service.getProductById(id));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // PUT - Update Product
    @PutMapping("/{id}")
    public ResponseEntity<ProductModel> updateProduct(
            @PathVariable Long id,
            @RequestBody ProductModel product) {

        try {
            return ResponseEntity.ok(
                service.updateProduct(id, product));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // DELETE - Delete Product
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteProduct(
            @PathVariable Long id) {

        try {
            return ResponseEntity.ok(service.deleteProduct(id));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
}
