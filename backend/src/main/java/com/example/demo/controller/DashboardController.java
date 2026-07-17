package com.example.demo.controller;

import java.util.*;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.demo.entity.InventoryInput;
import com.example.demo.repository.InventoryRepository;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "*")
public class DashboardController {

    @Autowired
    private InventoryRepository repository;

    @GetMapping("/stats")
    public Map<String, Object> getDashboardStats() {

        List<InventoryInput> data = repository.findAll();

        int totalProducts = data.size();

        int totalDemand = data.stream()
                .mapToInt(InventoryInput::getPredictedDemand)
                .sum();

        int lowStock = (int) data.stream()
                .filter(i -> i.getOpeningStock() < i.getPredictedDemand())
                .count();

        Map<String,Object> response = new HashMap<>();

        response.put("totalProducts", totalProducts);
        response.put("predictedDemand", totalDemand);
        response.put("lowStockAlerts", lowStock);

        return response;
    }

    @GetMapping("/forecast")
    public List<Integer> getForecast() {

        return repository.findAll()
                .stream()
                .map(InventoryInput::getPredictedDemand)
                .toList();
    }
    @GetMapping("/stock-status")
        public Map<String,Integer> getStockStatus(){

        List<InventoryInput> data = repository.findAll();

        int under = 0;
        int optimal = 0;
        int over = 0;

        for(InventoryInput i : data){

        int current = i.getOpeningStock() - i.getUnitsSold();

        if(current < i.getPredictedDemand()) under++;
        else if(current == i.getPredictedDemand()) optimal++;
        else over++;
        }

        Map<String,Integer> res = new HashMap<>();

        res.put("understock",under);
        res.put("optimal",optimal);
        res.put("overstock",over);

        return res;
        }
}