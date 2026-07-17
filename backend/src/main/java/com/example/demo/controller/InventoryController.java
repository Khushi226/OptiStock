// package com.example.demo.controller;

// // import com.example.demo.entity.Product;
// // import com.example.demo.service.InventoryService;
// // import org.springframework.web.bind.annotation.*;

// // import java.util.List;
// // import java.util.Map;

// // @RestController
// // @RequestMapping("/products")
// // @CrossOrigin
// // public class InventoryController {

// //     private final InventoryService service;

// //     public InventoryController(InventoryService service) {
// //         this.service = service;
// //     }

// //     @GetMapping
// //     public List<Product> getProducts() {
// //         return service.getAllProducts();
// //     }

// //     @PostMapping
// //     public Product addProduct(@RequestBody Product product) {
// //         return service.addProduct(product);
// //     }

// //     @GetMapping("/{id}")
// //     public Product getProductById(@PathVariable Long id) {
// //         return service.getProductById(id);
// //     }

// //     @DeleteMapping("/{id}")
// //     public String deleteProduct(@PathVariable Long id){
// //         service.deleteProduct(id);
// //         return "Product deleted successfully";
// //     }

// //     @PutMapping("/{id}/stock")
// //     public Product updateStock(@PathVariable Long id,
// //                            @RequestParam int stock){
// //         return service.updateStock(id, stock);
// //     }

// //     @PutMapping("/{id}")
// //     public Product updateProduct(@PathVariable Long id,
// //                                  @RequestBody Product product) {
// //         return service.updateProduct(id, product);
// //     }
    
// //     @GetMapping("/stock-status")
// //     public Map<String,List<Product>> getStockStatus(){
// //         return service.getStockStatus();
// //     }

// //     @GetMapping("/alerts")
// //     public Map<String, List<Product>> getStockAlerts() {
// //         return service.getStockAlerts();
// //     }
// // }



// // package com.supplychain.controller;

// import org.springframework.web.bind.annotation.*;

// import com.example.demo.dto.InventoryRequest;
// import com.example.demo.entity.InventoryInput;
// import com.example.demo.repository.InventoryRepository;

// import java.time.LocalDate;
// import java.util.HashMap;
// import java.util.Map;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.http.ResponseEntity;
// import com.example.demo.service.PredictionService;
// import com.example.demo.dto.GeneratedFeatures;

// @RestController
// @RequestMapping("/api/inventory")
// @CrossOrigin(origins = "*")
// public class InventoryController {

//     @Autowired
//     private InventoryRepository repository;

//     @Autowired
//     private PredictionService predictionService;

//     @PostMapping("/input")
//     // public ResponseEntity<?> receiveInventory(@RequestBody InventoryRequest request){

//     //     InventoryInput data = new InventoryInput();

//     //     data.setProduct(request.getProduct());
//     //     data.setBrand(request.getBrand());
//     //     data.setOpeningStock(request.getOpening_stock());
//     //     data.setUnitsSold(request.getUnits_sold());
//     //     data.setSellingPrice(request.getSelling_price_inr());
//     //     data.setProductionDate(LocalDate.parse(request.getProduction_date()));

//     //     // save to database
//     //     InventoryInput savedData = repository.save(data);

//     //     // generate ML features
//     //     GeneratedFeatures features =
//     //             predictionService.generateFeatures(savedData);

//     //     System.out.println("Generated Features: " + features);

//     //     int predictedDemand =
//     //             predictionService.callModel(savedData,features);

//     //     System.out.println("Predicted demand: " + predictedDemand);

//     //     return ResponseEntity.ok(features);
//     // }





//     public ResponseEntity<?> receiveInventory(@RequestBody InventoryRequest request) {

//         InventoryInput data = new InventoryInput();

//         data.setProduct(request.getProduct());
//         data.setBrand(request.getBrand());
//         data.setOpeningStock(request.getOpening_stock());
//         data.setUnitsSold(request.getUnits_sold());
//         data.setSellingPrice(request.getSelling_price_inr());
//         data.setProductionDate(LocalDate.parse(request.getProduction_date()));

//         InventoryInput savedData = repository.save(data);

//         GeneratedFeatures features =
//                 predictionService.generateFeatures(savedData);

//         int predictedDemand =
//                 predictionService.callModel(savedData, features);

//         savedData.setPredictedDemand(predictedDemand);

//         repository.save(savedData);

//         System.out.println("Predicted demand: " + predictedDemand);

//         Map<String, Object> response = new HashMap<>();
//         response.put("predicted_demand", predictedDemand);

//         return ResponseEntity.ok(response);
//     }
// }




















package com.example.demo.controller;

import org.springframework.web.bind.annotation.*;

import com.example.demo.dto.InventoryRequest;
import com.example.demo.entity.InventoryInput;
import com.example.demo.repository.InventoryRepository;
import com.example.demo.service.PredictionService;
import com.example.demo.dto.GeneratedFeatures;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;

@RestController
@RequestMapping("/api/inventory")
@CrossOrigin(origins = "*")
public class InventoryController {

    @Autowired
    private InventoryRepository repository;

    @Autowired
    private PredictionService predictionService;

    @PostMapping("/input")
    public ResponseEntity<?> receiveInventory(@RequestBody InventoryRequest request) {

        // 🔹 Step 1: Save incoming data
        InventoryInput data = new InventoryInput();

        data.setProduct(request.getProduct());
        data.setBrand(request.getBrand());
        data.setOpeningStock(request.getOpening_stock());
        data.setUnitsSold(request.getUnits_sold());
        data.setSellingPrice(request.getSelling_price_inr());
        data.setProductionDate(LocalDate.parse(request.getProduction_date()));

        InventoryInput savedData = repository.save(data);

        // 🔹 Step 2: Generate ML features
        GeneratedFeatures features =
                predictionService.generateFeatures(savedData);

        // 🔥 Step 3: Call ML model (daily + weekly)
        Map<String, Object> result =
                predictionService.callModel(savedData, features);

        int dailyPrediction = (int) result.get("daily");
        List<Integer> weeklyPredictions =
                (List<Integer>) result.get("weekly");

        // 🔹 Step 4: Save DAILY prediction in DB
        savedData.setPredictedDemand(dailyPrediction);
        repository.save(savedData);

        // 🔹 Step 5: Prepare response
        Map<String, Object> response = new HashMap<>();
        response.put("daily_prediction", dailyPrediction);
        response.put("weekly_predictions", weeklyPredictions);

        return ResponseEntity.ok(response);
    }
}