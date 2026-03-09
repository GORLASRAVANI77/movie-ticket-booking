package com.excelr.repo;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import com.excelr.entity.Show;


public interface ShowRepository extends JpaRepository<Show, Long>{

	List<Show> findByShowTimeAfter(LocalDateTime now);


}
