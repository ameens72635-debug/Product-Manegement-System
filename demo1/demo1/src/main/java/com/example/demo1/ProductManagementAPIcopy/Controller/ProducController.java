package com.example.demo1.ProductManagementAPIcopy.Controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import java.util.*;
import com.example.demo1.ProductManagementAPIcopy.Model.ProductEntity;
import com.example.demo1.ProductManagementAPIcopy.Service.ProductService;
@CrossOrigin(origins = "*")
@RestController 
public class ProducController {
    private final ProductService service;
    public ProducController(ProductService service){
        this.service=service;
    }
    @GetMapping ("/products")
    public List<ProductEntity> getAll(){
        return service.getAllPro();
    }
    @GetMapping ("/products/{id}")
    public ProductEntity getById(@PathVariable int id){
        return service.getId(id);
    }
    @PostMapping ("/product/add")
    public String add(@RequestBody ProductEntity product){
       try{
         service.addPro(product);
         return " Added product";
       }catch(Exception e){
        return " Error";
       }
    }
    @PutMapping ("/update/{id}")
    public String update(@PathVariable int id,@RequestBody ProductEntity product ){
        try{
             service.updatePro(id,product);
             return " Updated successfully";
        }catch(Exception e){
        return " Error";
       }
    }
    @DeleteMapping ("/delete/{id}")
    public String delete(@PathVariable int id){
       try{
         service.deletePro(id);
         return " Deleted product";
       }catch(Exception e){
        return " Error";
       }
    }   
}
