
package com.example.demo.Service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.example.demo.DAO.ProductDAO;
import com.example.demo.Entity.ProductEntity;
import com.example.demo.Model.ProductModel;

@Service
public class ProductService {

    private final ProductDAO dao;

    public ProductService(ProductDAO dao) {
        this.dao = dao;
    }

    // Convert Entity to Model
    private ProductModel convert(ProductEntity p) {

        ProductModel m = new ProductModel();

        m.setProductId(p.getProductId());
        m.setProductName(p.getProductName());
        m.setDescription(p.getDescription());
        m.setCategory(p.getCategory());
        m.setPrice(p.getPrice());
        m.setQuantity(p.getQuantity());

        return m;
    }

    // Convert Model to Entity
    private ProductEntity convert(ProductModel m) {

        ProductEntity p = new ProductEntity();

        p.setProductName(m.getProductName());
        p.setDescription(m.getDescription());
        p.setCategory(m.getCategory());
        p.setPrice(m.getPrice());
        p.setQuantity(m.getQuantity());

        return p;
    }

    // POST - Add Product
    public ProductModel addProduct(ProductModel model) {

        ProductEntity product = convert(model);

        return convert(dao.save(product));
    }

    // GET - All Products
    public List<ProductModel> getAllProducts() {

        return dao.getAll().stream()
                .map(p -> convert(p))
                .collect(Collectors.toList());
    }

    // GET - Product By ID
    public ProductModel getProductById(Long id) {

        ProductEntity product = dao.getById(id)
                .orElseThrow(() ->
                    new RuntimeException("Product not found: " + id));

        return convert(product);
    }

    // PUT - Update Product
    public ProductModel updateProduct(Long id, ProductModel model) {

        ProductEntity product = dao.getById(id)
                .orElseThrow(() ->
                    new RuntimeException("Product not found: " + id));

        product.setProductName(model.getProductName());
        product.setDescription(model.getDescription());
        product.setCategory(model.getCategory());
        product.setPrice(model.getPrice());
        product.setQuantity(model.getQuantity());

        return convert(dao.save(product));
    }

    // DELETE - Delete Product
    public String deleteProduct(Long id) {

        dao.getById(id).orElseThrow(() ->
            new RuntimeException("Product not found: " + id));

        dao.delete(id);

        return "Product deleted successfully!";
    }
}
