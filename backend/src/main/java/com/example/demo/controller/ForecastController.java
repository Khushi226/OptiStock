package com.example.demo.controller;

import com.example.demo.dto.DemandRequestDTO;
import com.example.demo.dto.DemandResponseDTO;
import com.example.demo.service.ForecastService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/forecast")
@CrossOrigin(origins = "*") // Allows React frontend requests
public class ForecastController {

    @Autowired
    private ForecastService forecastService;

    @PostMapping
    public ResponseEntity<DemandResponseDTO> predictDemand(@RequestBody DemandRequestDTO requestDTO) {
        DemandResponseDTO response = forecastService.getForecast(requestDTO);
        
        if ("error".equals(response.getStatus())) {
            return ResponseEntity.status(500).body(response);
        }
        
        return ResponseEntity.ok(response);
    }
}