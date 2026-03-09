package com.excelr.entity;

import jakarta.persistence.*;

@Entity
public class Payment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Double amount;
    private String status; // PAID, PENDING, FAILED
    
	public double getAmount() {
		return amount;
	}
	public void setAmount(double amount) {
		this.amount = amount;
	}
	 @OneToOne
	    @JoinColumn(name="booking_id")
	    private Booking booking;
	 
	public Booking getBooking() {
		return booking;
	}
	 public void setBooking(Booking booking) {
		 this.booking = booking;
	 }
	public Long getId() {
		return id;
	}
	public void setId(Long id) {
		this.id = id;
	}
	public String getStatus() {
		return status;
	}
	public void setStatus(String status) {
		this.status = status;
	}
	

    // getters & setters
}
