package com.example.demo1.ProductManagementAPIcopy.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo1.ProductManagementAPIcopy.Model.ProductEntity;

public interface ProductRepository extends JpaRepository<ProductEntity,Integer>{

    
} 