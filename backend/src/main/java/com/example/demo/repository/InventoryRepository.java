package com.example.demo.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.demo.entity.InventoryInput;

public interface InventoryRepository extends JpaRepository<InventoryInput, Long> {
}
