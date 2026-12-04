package com.example.demo1.ProductManagementAPIcopy.ProdctDAO;

import java.util.List;

import org.springframework.stereotype.Component;

import com.example.demo1.ProductManagementAPIcopy.Model.ProductEntity;
import com.example.demo1.ProductManagementAPIcopy.Repository.ProductRepository;

@Component 
public class ProductDao {
    private final ProductRepository repository;
    public ProductDao(ProductRepository repository){
        this.repository=repository;
    }
    public List<ProductEntity> getallProduct(){
        return repository.findAll();
    }
    public ProductEntity getByIdPro(int id){
       return repository.findById(id).get();
    }
     public ProductEntity addProduct(ProductEntity product){
       return repository.save(product);
    }
    public ProductEntity updateProduct(int id,ProductEntity product){
       ProductEntity oldData=repository.findById(id).orElseThrow();
       oldData.setProductName(product.getProductName());
       oldData.setCategory(product.getCategory());
       oldData.setPrice(product.getPrice());
       return repository.save(oldData);
    }
    public void deleteProduct(int id){
        repository.deleteById(id);;
    }
}
