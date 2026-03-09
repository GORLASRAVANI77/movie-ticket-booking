package com.excelr.repo;

import org.springframework.data.jpa.repository.JpaRepository;

import com.excelr.entity.Seat;

public interface SeatRepository extends JpaRepository<Seat, Long>{
	

}
