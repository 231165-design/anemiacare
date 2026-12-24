package com.anemiacare.controller;
import com.anemiacare.model.Usuario;
import com.anemiacare.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;
@RestController @RequestMapping("/api/auth")
public class AuthController {
  @Autowired private UsuarioRepository usuarioRepository;

  @PostMapping("/login")
  public ResponseEntity<?> login(@RequestBody Map<String,String> body) {
    String identificador = body.getOrDefault("identificador", "");
    String pass = body.getOrDefault("password", "");
    Optional<Usuario> u = usuarioRepository.findByEmail(identificador);
    if (u.isEmpty()) u = usuarioRepository.findByDni(identificador);
    if (u.isEmpty()) return ResponseEntity.status(401).body(Map.of("error","Usuario no encontrado"));
    // Contraseña de demo: cualquier pass si el usuario existe (o validar '123456')
    return ResponseEntity.ok(u.get());
  }

  @GetMapping("/usuarios")
  public List<Usuario> listar() { return usuarioRepository.findAll(); }

  @PostMapping("/seed")
  public ResponseEntity<?> seed() {
    if (usuarioRepository.findByEmail("rosa@anemiacare.com").isEmpty()) {
      Usuario rosa = new Usuario();
      rosa.setNombre("Rosa Quispe"); rosa.setEmail("rosa@anemiacare.com"); rosa.setDni("12345678"); rosa.setRol("PACIENTE");
      usuarioRepository.save(rosa);
      Usuario familiar = new Usuario();
      familiar.setNombre("Ana Quispe"); familiar.setEmail("ana@anemiacare.com"); familiar.setDni("87654321"); familiar.setRol("FAMILIAR");
      usuarioRepository.save(familiar);
      Usuario doctor = new Usuario();
      doctor.setNombre("Dr. Rivera"); doctor.setEmail("dr.rivera@anemiacare.com"); doctor.setDni("11223344"); doctor.setRol("DOCTOR");
      usuarioRepository.save(doctor);
    }
    return ResponseEntity.ok(Map.of("ok", true));
  }
}