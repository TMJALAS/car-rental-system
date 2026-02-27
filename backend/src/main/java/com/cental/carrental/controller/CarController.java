package com.cental.carrental.controller;

import com.cental.carrental.entity.Car;
import com.cental.carrental.repository.CarRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/cars")
@CrossOrigin(origins = "*")
public class CarController {

    @Autowired
    private CarRepository carRepository;

    @GetMapping
    public ResponseEntity<Map<String, Object>> getAllCars() {
        Map<String, Object> response = new HashMap<>();
        try {
            List<Car> cars = carRepository.findAll();
            response.put("success", true);
            response.put("data", cars);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Failed to fetch cars: " + e.getMessage());
            return ResponseEntity.internalServerError().body(response);
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<Map<String, Object>> getCarById(@PathVariable Long id) {
        Map<String, Object> response = new HashMap<>();
        try {
            Optional<Car> car = carRepository.findById(id);
            if (car.isPresent()) {
                response.put("success", true);
                response.put("data", car.get());
                return ResponseEntity.ok(response);
            } else {
                response.put("success", false);
                response.put("message", "Car not found");
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Failed to fetch car: " + e.getMessage());
            return ResponseEntity.internalServerError().body(response);
        }
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> createCar(@RequestBody Car car) {
        Map<String, Object> response = new HashMap<>();
        try {
            if (car.getName() == null || car.getName().trim().isEmpty() ||
                car.getType() == null || car.getType().trim().isEmpty() ||
                car.getPricePerDay() == null) {
                response.put("success", false);
                response.put("message", "Name, type, and price are required");
                return ResponseEntity.badRequest().body(response);
            }
            
            if (car.getAvailable() == null) {
                car.setAvailable(true);
            }
            
            Car savedCar = carRepository.save(car);
            response.put("success", true);
            response.put("message", "Car added successfully");
            response.put("data", savedCar);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Failed to add car: " + e.getMessage());
            return ResponseEntity.internalServerError().body(response);
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<Map<String, Object>> updateCar(@PathVariable Long id, @RequestBody Car carDetails) {
        Map<String, Object> response = new HashMap<>();
        try {
            Optional<Car> car = carRepository.findById(id);
            if (car.isPresent()) {
                Car existingCar = car.get();
                existingCar.setName(carDetails.getName());
                existingCar.setType(carDetails.getType());
                existingCar.setPricePerDay(carDetails.getPricePerDay());
                existingCar.setImage(carDetails.getImage());
                existingCar.setAvailable(carDetails.getAvailable());
                
                Car updatedCar = carRepository.save(existingCar);
                response.put("success", true);
                response.put("message", "Car updated successfully");
                response.put("data", updatedCar);
                return ResponseEntity.ok(response);
            } else {
                response.put("success", false);
                response.put("message", "Car not found");
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Failed to update car: " + e.getMessage());
            return ResponseEntity.internalServerError().body(response);
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Object>> deleteCar(@PathVariable Long id) {
        Map<String, Object> response = new HashMap<>();
        try {
            if (carRepository.existsById(id)) {
                carRepository.deleteById(id);
                response.put("success", true);
                response.put("message", "Car deleted successfully");
                return ResponseEntity.ok(response);
            } else {
                response.put("success", false);
                response.put("message", "Car not found");
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Failed to delete car: " + e.getMessage());
            return ResponseEntity.internalServerError().body(response);
        }
    }
   