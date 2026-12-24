package com.anemiacare.model;
import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name="mensajes_apoyo")
public class MensajeApoyo {
  @Id @GeneratedValue(strategy=GenerationType.UUID) private String id;
  @Column(name="de_usuario_id") private String deUsuarioId;
  @Column(name="para_usuario_id") private String paraUsuarioId;
  private String mensaje;
  @Column(name="creado_en") private LocalDateTime creadoEn = LocalDateTime.now();

  public String getId(){return id;} public void setId(String id){this.id=id;}
  public String getDeUsuarioId(){return deUsuarioId;} public void setDeUsuarioId(String d){this.deUsuarioId=d;}
  public String getParaUsuarioId(){return paraUsuarioId;} public void setParaUsuarioId(String p){this.paraUsuarioId=p;}
  public String getMensaje(){return mensaje;} public void setMensaje(String m){this.mensaje=m;}
  public LocalDateTime getCreadoEn(){return creadoEn;} public void setCreadoEn(LocalDateTime c){this.creadoEn=c;}
}