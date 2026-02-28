package com.cental.carrental.controller;

import com.cental.carrental.entity.Contact;
import com.cental.carrental.repository.ContactRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/contacts")
@CrossOrigin(origins = "*")
public class ContactController {

    @Autowired
    private ContactRepository contactRepository;

    @PostMapping
    public ResponseEntity<Map<String, Object>> createContact(@RequestParam String name,
                                                             @RequestParam String email,
                                                             @RequestParam(required = false) String subject,
                                                             @RequestParam String message) {
        Map<String, Object> response = new HashMap<>();

        // Validation
        if (name == null || name.trim().isEmpty() ||
            email == null || email.trim().isEmpty() ||
            message == null || message.trim().isEmpty()) {
            response.put("success", false);
            response.put("message", "Name, email, and message are required");
            return ResponseEntity.badRequest().body(response);
        }

        if (!email.matches("^[\\w-\\.]+@([\\w-]+\\.)+[\\w-]{2,4}$")) {
            response.put("success", false);
            response.put("message", "Invalid email format");
            return ResponseEntity.badRequest().body(response);
        }

        try {
            Contact contact = new Contact(name.trim(), email.trim(), subject != null ? subject.trim() : null, message.trim());
            contactRepository.save(contact);
            response.put("success", true);
            response.put("message", "Contact form submitted successfully");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Failed to submit contact form: " + e.getMessage());
            return ResponseEntity.internalServerError().body(response);
        }
    }

    @GetMapping
    public ResponseEntity<Map<String, Object>> getAllContacts() {
        Map<String, Object> response = new HashMap<>();
        try {
            List<Contact> contacts = contactRepository.findAll();
            response.put("success", true);
            response.put("data", contacts);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Failed to fetch contacts: " + e.getMessage());
            return ResponseEntity.internalServerError().body(response);
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Object>> deleteContact(@PathVariable Long id) {
        Map<String, Object> response = new HashMap<>();
        try {
            if (contactRepository.existsById(id)) {
                contactRepository.deleteById(id);
                response.put("success", true);
                response.put("message", "Contact deleted successfully");
                return ResponseEntity.ok(response);
            } else {
                response.put("success", false);
                response.put("message", "Contact not found");
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Failed to delete contact: " + e.getMessage());
            return ResponseEntity.internalServerError().body(response);
        }
    }
}
