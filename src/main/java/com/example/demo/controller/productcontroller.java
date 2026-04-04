package com.example.demo.controller;

import com.example.demo.model.product;
import com.example.demo.service.productservice;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/products")
public class productcontroller {

    @Autowired
    private productservice service;

    // ✅ Add single product
    @PostMapping
    public product addproduct(@RequestBody product p) {
        return service.save(p);
    }

    // ✅ Add multiple products (bulk insert)
    @PostMapping("/bulk")
    public List<product> addproducts(@RequestBody List<product> products) {
        return service.saveAll(products);
    }

    // ✅ Get all products
    @GetMapping
    public List<product> getproducts() {
        return service.getAll();
    }

    // ✅ Update product
    @PutMapping("/{id}")
    public product updateproduct(@PathVariable Long id, @RequestBody product p) {
        return service.update(id, p);
    }

    // ✅ Delete product
    @DeleteMapping("/{id}")
    public void deleteproduct(@PathVariable Long id) {
        service.delete(id);
    }
}
