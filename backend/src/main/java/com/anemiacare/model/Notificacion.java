package com.anemiacare.model;
import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name="notificaciones")
public class Notificacion {
  @Id @GeneratedValue(strategy=GenerationType.UUID)
  private String id;
  @Column(name="usuario_id") private String usuarioId;
  private String titulo;
  private String mensaje;
  private String tipo = "INFO";
  private Boolean leida = false;
  @Column(name="creada_en") private LocalDateTime creadaEn = LocalDateTime.now();

  public String getId(){return id;} public void setId(String id){this.id=id;}
  public String getUsuarioId(){return usuarioId;} public void setUsuarioId(String u){this.usuarioId=u;}
  public String getTitulo(){return titulo;} public void setTitulo(String t){this.titulo=t;}
  public String getMensaje(){return mensaje;} public void setMensaje(String m){this.mensaje=m;}
  public String getTipo(){return tipo;} public void setTipo(String t){this.tipo=t;}
  public Boolean getLeida(){return leida;} public void setLeida(Boolean l){this.leida=l;}
  public LocalDateTime getCreadaEn(){return creadaEn;} public void setCreadaEn(LocalDateTime c){this.creadaEn=c;}
}