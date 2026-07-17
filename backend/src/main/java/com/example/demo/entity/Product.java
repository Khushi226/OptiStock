package com.example.demo.entity;

import jakarta.persistence.*;

@Entity
@Table(name="products")
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String brand;

    private int stock;
    private int reorderPoint;
    private int maxStock;

    public Product(){}

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getBrand() {
        return brand;
    }

    public int getStock() {
        return stock;
    }

    public int getReorderPoint() {
        return reorderPoint;
    }

    public int getMaxStock() {
        return maxStock;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setBrand(String brand) {
        this.brand = brand;
    }

    public void setStock(int stock) {
        this.stock = stock;
    }

    public void setReorderPoint(int reorderPoint) {
        this.reorderPoint = reorderPoint;
    }

    public void setMaxStock(int maxStock) {
        this.maxStock = maxStock;
    }
}