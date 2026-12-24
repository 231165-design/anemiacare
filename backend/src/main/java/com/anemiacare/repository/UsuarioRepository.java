package com.anemiacare.repository;
import com.anemiacare.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List; import java.util.Optional;
public interface UsuarioRepository extends JpaRepository<Usuario,String> {
  Optional<Usuario> findByEmail(String email);
  Optional<Usuario> findByDni(String dni);
  List<Usuario> findByRol(String rol);
}