package com.anemiacare.controller;
import com.anemiacare.model.Notificacion;
import com.anemiacare.repository.NotificacionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/notificaciones")
public class NotificacionController {
  @Autowired private NotificacionRepository repo;

  @GetMapping("/{usuarioId}")
  public ResponseEntity<?> listar(@PathVariable String usuarioId) {
    List<Notificacion> lista = repo.findByUsuarioIdOrderByCreadaEnDesc(usuarioId);
    long noLeidas = repo.countByUsuarioIdAndLeidaFalse(usuarioId);
    Map<String,Object> resp = new HashMap<>();
    resp.put("notificaciones", lista);
    resp.put("noLeidas", noLeidas);
    return ResponseEntity.ok(resp);
  }

  @PostMapping
  public ResponseEntity<Notificacion> crear(@RequestBody Notificacion n) {
    n.setLeida(false);
    n.setCreadaEn(java.time.LocalDateTime.now());
    return ResponseEntity.ok(repo.save(n));
  }

  @PutMapping("/{id}/leer")
  public ResponseEntity<?> marcarLeida(@PathVariable String id) {
    Optional<Notificacion> opt = repo.findById(id);
    if (opt.isEmpty()) return ResponseEntity.notFound().build();
    Notificacion n = opt.get();
    n.setLeida(true);
    repo.save(n);
    return ResponseEntity.ok(n);
  }

  @PutMapping("/leer-todas/{usuarioId}")
  public ResponseEntity<?> leerTodas(@PathVariable String usuarioId) {
    List<Notificacion> lista = repo.findByUsuarioIdOrderByCreadaEnDesc(usuarioId);
    lista.forEach(n -> n.setLeida(true));
    repo.saveAll(lista);
    return ResponseEntity.ok(Map.of("ok", true));
  }
}