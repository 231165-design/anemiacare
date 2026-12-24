package com.anemiacare.repository;
import com.anemiacare.model.Paciente;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
public interface PacienteRepository extends JpaRepository<Paciente,String> {
  Optional<Paciente> findByUsuarioId(String usuarioId);
}