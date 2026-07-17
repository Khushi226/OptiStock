package com.example.demo.dto;

public class InventoryRequest {

    private String product;
    private String brand;
    private int opening_stock;
    private int units_sold;
    private double selling_price_inr;
    private String production_date;

    public String getProduct() {
        return product;
    }

    public void setProduct(String product) {
        this.product = product;
    }

    public String getBrand() {
        return brand;
    }

    public void setBrand(String brand) {
        this.brand = brand;
    }

    public int getOpening_stock() {
        return opening_stock;
    }

    public void setOpening_stock(int opening_stock) {
        this.opening_stock = opening_stock;
    }

    public int getUnits_sold() {
        return units_sold;
    }

    public void setUnits_sold(int units_sold) {
        this.units_sold = units_sold;
    }

    public double getSelling_price_inr() {
        return selling_price_inr;
    }

    public void setSelling_price_inr(double selling_price_inr) {
        this.selling_price_inr = selling_price_inr;
    }

    public String getProduction_date() {
        return production_date;
    }

    public void setProduction_date(String production_date) {
        this.production_date = production_date;
    }
}