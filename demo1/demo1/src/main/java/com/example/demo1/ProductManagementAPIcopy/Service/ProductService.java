package com.example.demo1.ProductManagementAPIcopy.Service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo1.ProductManagementAPIcopy.Model.ProductEntity;
import com.example.demo1.ProductManagementAPIcopy.ProdctDAO.ProductDao;

@Service 
public class ProductService {
    private final ProductDao dao;
    public ProductService(ProductDao dao){
        this.dao=dao;
    }
    public List<ProductEntity> getAllPro(){
        return dao.getallProduct();
    }
    public ProductEntity getId(int id){
        return dao.getByIdPro(id);
    }
    public ProductEntity addPro(ProductEntity product){
        return dao.addProduct(product);
    }
    public ProductEntity updatePro(int id,ProductEntity product){
        return dao.updateProduct(id,product);
    }
    public void  deletePro(int id){
         dao.deleteProduct(id);
    }
}
