package com.example.demo.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

public class DemandRequestDTO {

    private String product;
    private String brand;
    
    @JsonProperty("store_id")
    private String storeId;

    @JsonProperty("selling_price_inr")
    private Double sellingPriceInr;

    @JsonProperty("opening_stock")
    private Integer openingStock;

    @JsonProperty("day_of_week")
    private Integer dayOfWeek;

    private Integer month;
    private Integer day;

    @JsonProperty("lag_1")
    private Double lag1;

    // Getters and Setters
    public String getProduct() { return product; }
    public void setProduct(String product) { this.product = product; }

    public String getBrand() { return brand; }
    public void setBrand(String brand) { this.brand = brand; }

    public String getStoreId() { return storeId; }
    public void setStoreId(String storeId) { this.storeId = storeId; }

    public Double getSellingPriceInr() { return sellingPriceInr; }
    public void setSellingPriceInr(Double sellingPriceInr) { this.sellingPriceInr = sellingPriceInr; }

    public Integer getOpeningStock() { return openingStock; }
    public void setOpeningStock(Integer openingStock) { this.openingStock = openingStock; }

    public Integer getDayOfWeek() { return dayOfWeek; }
    public void setDayOfWeek(Integer dayOfWeek) { this.dayOfWeek = dayOfWeek; }

    public Integer getMonth() { return month; }
    public void setMonth(Integer month) { this.month = month; }

    public Integer getDay() { return day; }
    public void setDay(Integer day) { this.day = day; }

    public Double getLag1() { return lag1; }
    public void setLag1(Double lag1) { this.lag1 = lag1; }
}