package com.anemiacare.repository;
import com.anemiacare.model.ObservacionMedica;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface ObservacionMedicaRepository extends JpaRepository<ObservacionMedica,String> {
  List<ObservacionMedica> findByPacienteIdOrderByFechaDesc(String pacienteId);
}