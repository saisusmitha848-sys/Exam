
package com.example.demo.Service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.DAO.MaintenanceRequestDAO;
import com.example.demo.Model.MaintenanceRequestEntity;

@Service
public class MaintenanceRequestService {

    private final MaintenanceRequestDAO dao;

    public MaintenanceRequestService(MaintenanceRequestDAO dao) {
        this.dao = dao;
    }

    // Add Request
    public MaintenanceRequestEntity addRequest(
            MaintenanceRequestEntity request) {

        if (request.getSubmittedDate() == null) {
            request.setSubmittedDate(LocalDate.now());
        }

        if (request.getRequestStatus() == null ||
                request.getRequestStatus().isBlank()) {
            request.setRequestStatus("Pending");
        }

        return dao.save(request);
    }

    // Get All Requests
    public List<MaintenanceRequestEntity> getAllRequests() {
        return dao.getAll();
    }

    // Get Request By ID
    public MaintenanceRequestEntity getRequestById(Long id) {
        return dao.getById(id)
                .orElseThrow(() ->
                    new RuntimeException("Request not found with ID: " + id));
    }

    // Update Request
    public MaintenanceRequestEntity updateRequest(
            Long id, MaintenanceRequestEntity request) {

        MaintenanceRequestEntity oldRequest = getRequestById(id);

        oldRequest.setConsumerName(request.getConsumerName());
        oldRequest.setConsumerNumber(request.getConsumerNumber());
        oldRequest.setIssueType(request.getIssueType());
        oldRequest.setIssueDescription(request.getIssueDescription());
        oldRequest.setServiceArea(request.getServiceArea());
        oldRequest.setRequestStatus(request.getRequestStatus());

        if (request.getSubmittedDate() != null) {
            oldRequest.setSubmittedDate(request.getSubmittedDate());
        }

        return dao.save(oldRequest);
    }

    // Delete Request
    public String deleteRequest(Long id) {

        getRequestById(id);
        dao.delete(id);

        return "Maintenance request deleted successfully!";
    }
}

