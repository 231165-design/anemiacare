package com.anemiacare.model;
import jakarta.persistence.*;
@Entity @Table(name="usuarios")
public class Usuario {
  @Id @GeneratedValue(strategy=GenerationType.UUID) private String id;
  private String nombre; private String email; private String dni; private String rol;
  public String getId(){return id;} public void setId(String id){this.id=id;}
  public String getNombre(){return nombre;} public void setNombre(String n){this.nombre=n;}
  public String getEmail(){return email;} public void setEmail(String e){this.email=e;}
  public String getDni(){return dni;} public void setDni(String d){this.dni=d;}
  public String getRol(){return rol;} public void setRol(String r){this.rol=r;}
}