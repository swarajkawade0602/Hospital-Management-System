package com.hms.hospitalbackend.controller;

import com.hms.hospitalbackend.model.*;
import com.hms.hospitalbackend.service.AppointmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/appointments")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class AppointmentController {

    private final AppointmentService appointmentService;

    @PostMapping("/book")
    public Appointment bookAppointment(@RequestParam Long patientId,
                                       @RequestParam Long doctorId,
                                       @RequestParam String dateTime) {
        LocalDateTime parsed = LocalDateTime.parse(dateTime);
        return appointmentService.bookAppointment(patientId, doctorId, parsed);
    }

    @GetMapping("/patient/{id}")
    public List<Appointment> getPatientAppointments(@PathVariable Long id) {
        return appointmentService.getAppointmentsForPatient(id);
    }

    @GetMapping("/doctor/{id}")
    public List<Appointment> getDoctorAppointments(@PathVariable Long id) {
        return appointmentService.getAppointmentsForDoctor(id);
    }

    @PutMapping("/{id}/status")
    public Appointment updateStatus(@PathVariable Long id,
                                    @RequestParam AppointmentStatus status,
                                    @RequestParam(required = false) String prescription) {
        return appointmentService.updateStatus(id, status, prescription);
    }

    @GetMapping("/all")
    public List<Appointment> getAll() {
        return appointmentService.getAllAppointments();
    }
}