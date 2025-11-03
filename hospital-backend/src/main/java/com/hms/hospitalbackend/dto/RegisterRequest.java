package com.hms.hospitalbackend.dto;

import com.hms.hospitalbackend.model.Role;
import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RegisterRequest {
    private String fullName;
    private String email;
    private String password;
    private String phone;
    private Role role;
    private String specialization; // optional for doctors
}