package com.example.demo.service;

import com.example.demo.entity.Product;
import com.example.demo.repository.ProductRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class InventoryService {

    private final ProductRepository repository;

    public InventoryService(ProductRepository repository) {
        this.repository = repository;
    }

    public List<Product> getAllProducts() {
        return repository.findAll();
    }

    public Product addProduct(Product product) {
        return repository.save(product);
    }

    public Product getProductById(Long id) {
        return repository.findById(id).orElse(null);
    }

    public void deleteProduct(Long id) {
        repository.deleteById(id);
    }

    public Product updateStock(Long id, int stock) {
        Product product = repository.findById(id).orElseThrow();
        product.setStock(stock);
        return repository.save(product);
    }

    public Map<String, List<Product>> getStockStatus() {

        List<Product> products = repository.findAll();

        List<Product> understock = new ArrayList<>();
        List<Product> overstock = new ArrayList<>();
        List<Product> optimal = new ArrayList<>();

        for (Product p : products) {

            if (p.getStock() < p.getReorderPoint())
                understock.add(p);

            else if (p.getStock() > p.getMaxStock())
                overstock.add(p);

            else
                optimal.add(p);
        }

        Map<String, List<Product>> result = new HashMap<>();

        result.put("understock", understock);
        result.put("overstock", overstock);
        result.put("optimal", optimal);

        return result;
    }

    public Product updateProduct(Long id, Product updatedProduct) {

        Product product = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        product.setName(updatedProduct.getName());
        product.setBrand(updatedProduct.getBrand());
        product.setStock(updatedProduct.getStock());
        product.setReorderPoint(updatedProduct.getReorderPoint());
        product.setMaxStock(updatedProduct.getMaxStock());

        return repository.save(product);
    }

    public Map<String, List<Product>> getStockAlerts() {

        List<Product> products = repository.findAll();

        List<Product> understock = new ArrayList<>();
        List<Product> overstock = new ArrayList<>();
        List<Product> optimal = new ArrayList<>();

        for (Product p : products) {

            if (p.getStock() < p.getReorderPoint())
                understock.add(p);

            else if (p.getStock() > p.getMaxStock())
                overstock.add(p);

            else
                optimal.add(p);
        }

        Map<String, List<Product>> result = new HashMap<>();

        result.put("understock", understock);
        result.put("overstock", overstock);
        result.put("optimal", optimal);

        return result;
    }
}