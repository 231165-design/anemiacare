package com.anemiacare.repository;
import com.anemiacare.model.MensajeApoyo;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MensajeApoyoRepository extends JpaRepository<MensajeApoyo, String> {
  List<MensajeApoyo> findByDeUsuarioIdOrParaUsuarioIdOrderByCreadoEnAsc(String de, String para);
}