
package com.example.demo.Controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.demo.Model.MaintenanceRequestEntity;
import com.example.demo.Service.MaintenanceRequestService;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/maintenance-requests")
public class MaintenanceRequestController {

    private final MaintenanceRequestService service;

    public MaintenanceRequestController(
            MaintenanceRequestService service) {
        this.service = service;
    }

    // POST - Add Request
    @PostMapping
    public ResponseEntity<MaintenanceRequestEntity> addRequest(
            @RequestBody MaintenanceRequestEntity request) {

        return ResponseEntity.ok(service.addRequest(request));
    }

    // GET - Get All Requests
    @GetMapping
    public ResponseEntity<List<MaintenanceRequestEntity>> getAllRequests() {

        return ResponseEntity.ok(service.getAllRequests());
    }

    // GET - Get Request By ID
    @GetMapping("/{id}")
    public ResponseEntity<MaintenanceRequestEntity> getRequestById(
            @PathVariable Long id) {

        try {
            return ResponseEntity.ok(service.getRequestById(id));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // PUT - Update Request
    @PutMapping("/{id}")
    public ResponseEntity<MaintenanceRequestEntity> updateRequest(
            @PathVariable Long id,
            @RequestBody MaintenanceRequestEntity request) {

        try {
            return ResponseEntity.ok(service.updateRequest(id, request));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // DELETE - Delete Request
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteRequest(
            @PathVariable Long id) {

        try {
            return ResponseEntity.ok(service.deleteRequest(id));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
}


