package com.anemiacare.model;
import jakarta.persistence.*; import java.time.LocalDateTime;
@Entity @Table(name="observaciones_medicas")
public class ObservacionMedica {
  @Id @GeneratedValue(strategy=GenerationType.UUID) private String id;
  @Column(name="doctor_id") private String doctorId;
  @Column(name="paciente_id") private String pacienteId;
  private String nota;
  private LocalDateTime fecha = LocalDateTime.now();
  public String getId(){return id;} public void setId(String id){this.id=id;}
  public String getDoctorId(){return doctorId;} public void setDoctorId(String d){this.doctorId=d;}
  public String getPacienteId(){return pacienteId;} public void setPacienteId(String p){this.pacienteId=p;}
  public String getNota(){return nota;} public void setNota(String n){this.nota=n;}
  public LocalDateTime getFecha(){return fecha;} public void setFecha(LocalDateTime f){this.fecha=f;}
}