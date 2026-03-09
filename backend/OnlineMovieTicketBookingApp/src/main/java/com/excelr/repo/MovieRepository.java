package com.excelr.repo;

import org.springframework.data.jpa.repository.JpaRepository;

import com.excelr.entity.Movie;

public interface MovieRepository extends JpaRepository<Movie, Long>{

}
