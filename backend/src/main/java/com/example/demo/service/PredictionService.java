// package com.example.demo.service;

// import java.time.*;
// import java.time.temporal.ChronoUnit;

// import org.springframework.stereotype.Service;

// import com.example.demo.dto.GeneratedFeatures;
// import com.example.demo.entity.InventoryInput;
// import org.springframework.web.client.RestTemplate;
// import java.util.HashMap;
// import java.util.Map;


// @Service
// public class PredictionService {

//     public GeneratedFeatures generateFeatures(InventoryInput data){

//         // closing stock
//         int closingStock = data.getOpeningStock() - data.getUnitsSold();

//         // expiry logic (example shelf life = 5 days for milk)
//         LocalDate expiryDate = data.getProductionDate().plusDays(5);

//         long daysToExpiry =
//                 ChronoUnit.DAYS.between(LocalDate.now(), expiryDate);

//         // weekend detection
//         DayOfWeek day = LocalDate.now().getDayOfWeek();

//         int isWeekend =
//                 (day == DayOfWeek.SATURDAY || day == DayOfWeek.SUNDAY) ? 1 : 0;

//         // season detection
//         int month = LocalDate.now().getMonthValue();

//         String season;

//         if(month >= 3 && month <= 5){
//             season = "summer";
//         }
//         else if(month >= 6 && month <= 9){
//             season = "monsoon";
//         }
//         else{
//             season = "winter";
//         }

//         GeneratedFeatures features = new GeneratedFeatures();

//         features.setPrice(data.getSellingPrice());
//         features.setOpeningStock(data.getOpeningStock());
//         features.setUnitsSold(data.getUnitsSold());
//         features.setClosingStock(closingStock);
//         features.setIsWeekend(isWeekend);
//         features.setDaysToExpiry(daysToExpiry);
//         features.setSeason(season);

//         return features;
//     }

//     public int callModel(InventoryInput savedData, GeneratedFeatures features){

//         RestTemplate restTemplate = new RestTemplate();

//         // String url = "http://localhost:5000/predict";

//         String url = "http://localhost:5000/predict-weekly";

//         Map<String,Object> payload = new HashMap<>();

//         payload.put("product", savedData.getProduct());
//         payload.put("brand", savedData.getBrand());
//         payload.put("selling_price_inr", features.getPrice());
//         payload.put("opening_stock", features.getOpeningStock());
//         payload.put("units_sold", features.getUnitsSold());
//         payload.put("closing_stock", features.getClosingStock());
//         payload.put("season", features.getSeason());
//         payload.put("is_weekend", features.getIsWeekend());

//         Map response =
//                 restTemplate.postForObject(url, payload, Map.class);

//         // return (int) response.get("predicted_demand");


//         // Map<String, Object> res =
//         //         restTemplate.postForObject(url, payload, Map.class);

//         // int weekly =
//         //         (int) res.get("weekly_total");

//         // return weekly;

//     }
// }










package com.example.demo.service;

import java.time.*;
import java.time.temporal.ChronoUnit;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import com.example.demo.dto.GeneratedFeatures;
import com.example.demo.entity.InventoryInput;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class PredictionService {

    // 🔹 Feature Engineering
    public GeneratedFeatures generateFeatures(InventoryInput data){

        int closingStock = data.getOpeningStock() - data.getUnitsSold();

        LocalDate expiryDate = data.getProductionDate().plusDays(5);

        long daysToExpiry =
                ChronoUnit.DAYS.between(LocalDate.now(), expiryDate);

        DayOfWeek day = LocalDate.now().getDayOfWeek();

        int isWeekend =
                (day == DayOfWeek.SATURDAY || day == DayOfWeek.SUNDAY) ? 1 : 0;

        int month = LocalDate.now().getMonthValue();

        String season;

        if(month >= 3 && month <= 5){
            season = "summer";
        }
        else if(month >= 6 && month <= 9){
            season = "monsoon";
        }
        else{
            season = "winter";
        }

        GeneratedFeatures features = new GeneratedFeatures();

        features.setPrice(data.getSellingPrice());
        features.setOpeningStock(data.getOpeningStock());
        features.setUnitsSold(data.getUnitsSold());
        features.setClosingStock(closingStock);
        features.setIsWeekend(isWeekend);
        features.setDaysToExpiry(daysToExpiry);
        features.setSeason(season);

        return features;
    }


    // 🔥 FINAL METHOD (DAILY + GENERATED WEEKLY FORECAST)
    public Map<String, Object> callModel(InventoryInput savedData, GeneratedFeatures features){

        RestTemplate restTemplate = new RestTemplate();

        // Single valid Flask endpoint
        String dailyUrl = "http://localhost:5000/predict";

        Map<String, Object> payload = new HashMap<>();

        payload.put("product", savedData.getProduct());
        payload.put("brand", savedData.getBrand());
        payload.put("selling_price_inr", features.getPrice());
        payload.put("opening_stock", features.getOpeningStock());
        payload.put("units_sold", features.getUnitsSold());
        payload.put("closing_stock", features.getClosingStock());
        payload.put("season", features.getSeason());
        payload.put("is_weekend", features.getIsWeekend());

        try {

            // 🔹 DAILY PREDICTION FROM FLASK
            // Map dailyRes = restTemplate.postForObject(dailyUrl, payload, Map.class);

            // if (dailyRes == null || !dailyRes.containsKey("predicted_demand")) {
            //     throw new RuntimeException("Flask response missing 'predicted_demand'");
            // }

            // Number dailyNum = (Number) dailyRes.get("predicted_demand");
            // int dailyPrediction = Math.max(0, (int) Math.round(dailyNum.doubleValue()));

            // 🔹 GENERATE 7-DAY WEEKLY FORECAST FROM DAILY PREDICTION
            // List<Integer> weeklyPredictions = new ArrayList<>();
            // for (int i = 0; i < 7; i++) {
            //     // Generates daily estimates (e.g. slight variation or baseline daily demand)
            //     weeklyPredictions.add(dailyPrediction);
            // }

            // 🔹 GENERATE DYNAMIC 7-DAY FORECAST
            // 🔹 GENERATE 7-DAY FORECAST USING FLASK MODEL FOR EACH DAY
                List<Integer> weeklyPredictions = new ArrayList<>();
                LocalDate today = LocalDate.now();

                // Clone base payload so we don't mutate original object if reused
                Map<String, Object> dailyPayload = new HashMap<>(payload);

                for (int i = 0; i < 7; i++) {
                    LocalDate futureDate = today.plusDays(i);

                    // 1. Update date-based features for the specific day
                    dailyPayload.put("date", futureDate.toString()); // e.g., "2026-07-21"
                    dailyPayload.put("day_of_week", futureDate.getDayOfWeek().getValue()); // 1 = Mon, 7 = Sun
                    dailyPayload.put("is_weekend", (futureDate.getDayOfWeek() == DayOfWeek.SATURDAY || 
                                                futureDate.getDayOfWeek() == DayOfWeek.SUNDAY) ? 1 : 0);

                    // 2. Call Flask API for this specific day
                    Map dailyRes = restTemplate.postForObject(dailyUrl, dailyPayload, Map.class);

                    if (dailyRes == null || !dailyRes.containsKey("predicted_demand")) {
                        throw new RuntimeException("Flask response missing 'predicted_demand' for date: " + futureDate);
                    }

                    // 3. Extract and parse the model prediction
                    Number dailyNum = (Number) dailyRes.get("predicted_demand");
                    int projectedDemand = Math.max(0, (int) Math.round(dailyNum.doubleValue()));

                    weeklyPredictions.add(projectedDemand);
                }

                // Day 0 is today's daily prediction
                int dailyPrediction = weeklyPredictions.get(0);

                // 🔹 FINAL RESULT MAP
                Map<String, Object> result = new HashMap<>();
                result.put("daily", dailyPrediction);
                result.put("weekly", weeklyPredictions);

                return result;
        } catch (Exception e) {
            throw new RuntimeException("Error calling ML service: " + e.getMessage(), e);
        }
    }
}