package com.example.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.web.bind.annotation.*;

import com.example.demo.model.product;

import com.example.demo.service.productservice;

@RestController

@CrossOrigin(origins = "*")

@RequestMapping("/products")

public class productcontroller {

    @Autowired
    private productservice service;

    @PostMapping

    public product addProduct(

            @RequestBody product p) {

        return service.save(p);
    }

    @GetMapping

    public List<product> getProducts() {

        return service.getAll();
    }

    @PutMapping("/{id}")

    public product updateProduct(

            @PathVariable Long id,

            @RequestBody product p) {

        return service.update(id, p);
    }

    @DeleteMapping("/{id}")

    public void deleteProduct(

            @PathVariable Long id) {

        service.delete(id);
    }

}