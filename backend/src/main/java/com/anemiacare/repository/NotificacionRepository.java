package com.anemiacare.repository;
import com.anemiacare.model.Notificacion;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface NotificacionRepository extends JpaRepository<Notificacion, String> {
  List<Notificacion> findByUsuarioIdOrderByCreadaEnDesc(String usuarioId);
  long countByUsuarioIdAndLeidaFalse(String usuarioId);
}