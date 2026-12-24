package com.anemiacare.repository;

import com.anemiacare.model.Registro;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface RegistroRepository extends JpaRepository<Registro, String> {
    List<Registro> findByPacienteIdOrderByFechaDesc(String pacienteId);
}
