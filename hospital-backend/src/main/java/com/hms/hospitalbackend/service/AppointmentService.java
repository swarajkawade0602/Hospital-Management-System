package com.hms.hospitalbackend.service;

import com.hms.hospitalbackend.model.*;
import com.hms.hospitalbackend.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final UserRepository userRepository;

    public Appointment bookAppointment(Long patientId, Long doctorId, LocalDateTime dateTime) {
        User patient = userRepository.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found"));
        User doctor = userRepository.findById(doctorId)
                .orElseThrow(() -> new RuntimeException("Doctor not found"));

        Appointment appt = Appointment.builder()
                .patient(patient)
                .doctor(doctor)
                .appointmentDate(dateTime)
                .status(AppointmentStatus.PENDING)
                .build();
        return appointmentRepository.save(appt);
    }

    public List<Appointment> getAppointmentsForPatient(Long patientId) {
        User patient = userRepository.findById(patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found"));
        return appointmentRepository.findByPatient(patient);
    }

    public List<Appointment> getAppointmentsForDoctor(Long doctorId) {
        User doctor = userRepository.findById(doctorId)
                .orElseThrow(() -> new RuntimeException("Doctor not found"));
        return appointmentRepository.findByDoctor(doctor);
    }

    public Appointment updateStatus(Long appointmentId, AppointmentStatus status, String prescription) {
        Appointment appt = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new RuntimeException("Appointment not found"));
        appt.setStatus(status);
        appt.setPrescription(prescription);
        return appointmentRepository.save(appt);
    }

    public List<Appointment> getAllAppointments() {
        return appointmentRepository.findAll();
    }
}