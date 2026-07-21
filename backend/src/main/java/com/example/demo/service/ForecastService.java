package com.example.demo.service;

import com.example.demo.dto.DemandRequestDTO;
import com.example.demo.dto.DemandResponseDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class ForecastService {

    @Autowired
    private RestTemplate restTemplate;

    private static final String ML_API_URL = "http://localhost:5000/predict";

    public DemandResponseDTO getForecast(DemandRequestDTO requestDTO) {
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        HttpEntity<DemandRequestDTO> entity = new HttpEntity<>(requestDTO, headers);

        try {
            return restTemplate.postForObject(ML_API_URL, entity, DemandResponseDTO.class);
        } catch (Exception e) {
            DemandResponseDTO errorResponse = new DemandResponseDTO();
            errorResponse.setStatus("error");
            errorResponse.setMessage("Failed to connect to ML prediction service: " + e.getMessage());
            return errorResponse;
        }
    }
}