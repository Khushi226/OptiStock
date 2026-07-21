package com.example.demo.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

public class DemandResponseDTO {

    private String status;

    @JsonProperty("predicted_demand")
    private Double predictedDemand;

    private String message; // Used if error occurs

    // Getters and Setters
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public Double getPredictedDemand() { return predictedDemand; }
    public void setPredictedDemand(Double predictedDemand) { this.predictedDemand = predictedDemand; }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
}