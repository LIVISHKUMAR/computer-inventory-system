package com.inventory.controller;

import com.inventory.service.DeviceService;
import com.inventory.service.CategoryService;
import com.inventory.service.SupplierService;
import com.inventory.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

@RestController
@RequestMapping("/reports")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ReportController {

    private final DeviceService deviceService;
    private final CategoryService categoryService;
    private final SupplierService supplierService;
    private final UserService userService;

    @GetMapping("/devices/export")
    public ResponseEntity<byte[]> exportDevicesToCSV() throws IOException {
        String[] headerRow = new String[]{"Asset ID", "Name", "Serial Number", "Category", "Supplier", "Status", "Location", "Assigned To", "Purchase Date", "Warranty Expiry", "Purchase Cost"};
        List<String[]> data = new ArrayList<>();
        data.add(headerRow);

        ByteArrayOutputStream outputStream = new ByteArrayOutputStream();
        PrintWriter writer = new PrintWriter(outputStream);

        for (String[] row : data) {
            writer.println(String.join(",", row));
        }

        writer.flush();
        byte[] csvBytes = outputStream.toByteArray();

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
        headers.setContentDispositionFormData("attachment", "devices_export.csv");

        return ResponseEntity.ok()
                .headers(headers)
                .body(csvBytes);
    }

    @GetMapping("/status-summary")
    public ResponseEntity<Object> getStatusSummary() {
        return ResponseEntity.ok(deviceService.getStatusSummary());
    }
}
