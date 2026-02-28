package com.cental.carrental.controller;

import com.cental.carrental.entity.Booking;
import com.cental.carrental.repository.BookingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.LocalTime;
import java.time.format.DateTimeParseException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "*")
public class BookingController {

    @Autowired
    private BookingRepository bookingRepository;

    @PostMapping
    public ResponseEntity<Map<String, Object>> createBooking(@RequestParam String car_type,
                                                             @RequestParam String pickup_location,
                                                             @RequestParam(required = false) String dropoff_location,
                                                             @RequestParam String pickup_date,
                                                             @RequestParam String pickup_time,
                                                             @RequestParam(required = false) String dropoff_date,
                                                             @RequestParam(required = false) String dropoff_time,
                                                             @RequestParam String name,
                                                             @RequestParam String email,
                                                             @RequestParam String phone) {
        Map<String, Object> response = new HashMap<>();

        // Validation
        if (car_type == null || car_type.trim().isEmpty() ||
            pickup_location == null || pickup_location.trim().isEmpty() ||
            pickup_date == null || pickup_date.trim().isEmpty() ||
            pickup_time == null || pickup_time.trim().isEmpty() ||
            name == null || name.trim().isEmpty() ||
            email == null || email.trim().isEmpty() ||
            phone == null || phone.trim().isEmpty()) {
            response.put("success", false);
            response.put("message", "All required fields must be filled");
            return ResponseEntity.badRequest().body(response);
        }

        if (!email.matches("^[\\w-\\.]+@([\\w-]+\\.)+[\\w-]{2,4}$")) {
            response.put("success", false);
            response.put("message", "Invalid email format");
            return ResponseEntity.badRequest().body(response);
        }

        try {
            LocalDate pickupDate = LocalDate.parse(pickup_date);
            LocalTime pickupTime = LocalTime.parse(pickup_time);
            LocalDate dropoffDate = dropoff_date != null && !dropoff_date.trim().isEmpty() ? LocalDate.parse(dropoff_date) : null;
            LocalTime dropoffTime = dropoff_time != null && !dropoff_time.trim().isEmpty() ? LocalTime.parse(dropoff_time) : null;

            Booking booking = new Booking(car_type.trim(), pickup_location.trim(),
                                        dropoff_location != null ? dropoff_location.trim() : null,
                                        pickupDate, pickupTime, dropoffDate, dropoffTime,
                                        name.trim(), email.trim(), phone.trim());
            bookingRepository.save(booking);
            response.put("success", true);
            response.put("message", "Booking submitted successfully");
            return ResponseEntity.ok(response);
        } catch (DateTimeParseException e) {
            response.put("success", false);
            response.put("message", "Invalid date or time format");
            return ResponseEntity.badRequest().body(response);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Failed to submit booking: " + e.getMessage());
            return ResponseEntity.internalServerError().body(response);
        }
    }

    @GetMapping
    public ResponseEntity<Map<String, Object>> getAllBookings() {
        Map<String, Object> response = new HashMap<>();
        try {
            List<Booking> bookings = bookingRepository.findAll();
            response.put("success", true);
            response.put("data", bookings);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Failed to fetch bookings: " + e.getMessage());
            return ResponseEntity.internalServerError().body(response);
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Object>> deleteBooking(@PathVariable Long id) {
        Map<String, Object> response = new HashMap<>();
        try {
            if (bookingRepository.existsById(id)) {
                bookingRepository.deleteById(id);
                response.put("success", true);
                response.put("message", "Booking deleted successfully");
                return ResponseEntity.ok(response);
            } else {
                response.put("success", false);
                response.put("message", "Booking not found");
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Failed to delete booking: " + e.getMessage());
            return ResponseEntity.internalServerError().body(response);
        }
    }
}
