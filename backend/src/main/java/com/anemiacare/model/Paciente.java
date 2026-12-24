package com.anemiacare.model;
import jakarta.persistence.*;
@Entity @Table(name="pacientes")
public class Paciente {
  @Id @GeneratedValue(strategy=GenerationType.UUID) private String id;
  @Column(name="usuario_id") private String usuarioId;
  private Integer edad; private String diagnostico;
  private String medicamento; @Column(name="dosis_horario") private String dosisHorario;
  @Column(name="hemoglobina_inicial") private Double hemoglobinaInicial;
  @Column(name="racha_dias") private Integer rachaDias;
  public String getId(){return id;} public void setId(String id){this.id=id;}
  public String getUsuarioId(){return usuarioId;} public void setUsuarioId(String u){this.usuarioId=u;}
  public Integer getEdad(){return edad;} public void setEdad(Integer e){this.edad=e;}
  public String getDiagnostico(){return diagnostico;} public void setDiagnostico(String d){this.diagnostico=d;}
  public String getMedicamento(){return medicamento;} public void setMedicamento(String m){this.medicamento=m;}
  public String getDosisHorario(){return dosisHorario;} public void setDosisHorario(String d){this.dosisHorario=d;}
  public Double getHemoglobinaInicial(){return hemoglobinaInicial;} public void setHemoglobinaInicial(Double h){this.hemoglobinaInicial=h;}
  public Integer getRachaDias(){return rachaDias;} public void setRachaDias(Integer r){this.rachaDias=r;}
}