package com.excelr.repo;

import org.springframework.data.jpa.repository.JpaRepository;

import com.excelr.entity.Booking;

public interface BookingRepository extends JpaRepository<Booking, Long>{

	
}
