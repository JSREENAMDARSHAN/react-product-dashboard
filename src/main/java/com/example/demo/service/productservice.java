package com.example.demo.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.model.product;
import com.example.demo.repository.productrepository;

@Service
public class productservice {

    @Autowired
    private productrepository repo;

    public product save(product p) {

        return repo.save(p);
    }

    public List<product> getAll() {

        return repo.findAll();
    }

    public product update(Long id,
            product p) {

        product existing = repo.findById(id)
                .orElseThrow();

        existing.setTitle(
                p.getTitle());

        existing.setDescription(
                p.getDescription());

        existing.setPrice(
                p.getPrice());

        return repo.save(existing);
    }

    public void delete(Long id) {

        repo.deleteById(id);
    }

}