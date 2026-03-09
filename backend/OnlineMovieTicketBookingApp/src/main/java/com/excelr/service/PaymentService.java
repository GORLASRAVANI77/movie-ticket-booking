package com.excelr.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.excelr.entity.Payment;
import com.excelr.repo.PaymentRepository;

@Service
public class PaymentService {

    @Autowired
    private PaymentRepository paymentRepo;

    public Payment createPayment(Payment payment) {
        return paymentRepo.save(payment);
    }

    public Payment getPayment(Long id) { return paymentRepo.findById(id).orElseThrow(() -> new RuntimeException("Payment not found")); }
}