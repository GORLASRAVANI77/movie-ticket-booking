package com.excelr.repo;

import org.springframework.data.jpa.repository.JpaRepository;

import com.excelr.entity.User;

public interface UserRepository extends JpaRepository<User, Long>{
	
	

}
