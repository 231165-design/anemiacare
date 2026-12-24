package com.anemiacare.controller;

import com.anemiacare.model.MensajeApoyo;
import com.anemiacare.repository.MensajeApoyoRepository;
import com.anemiacare.repository.UsuarioRepository;
import com.anemiacare.model.Usuario;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/mensajes")
public class MensajeController {

    @Autowired private MensajeApoyoRepository mensajeApoyoRepository;
    @Autowired private UsuarioRepository usuarioRepository;

    // Lista todos los mensajes donde participa el usuario (de o para)
    @GetMapping("/{usuarioId}")
    public ResponseEntity<?> listar(@PathVariable String usuarioId) {
        List<MensajeApoyo> todos = mensajeApoyoRepository.findAll();
        Map<String, String> nombres = new HashMap<>();
        usuarioRepository.findAll().forEach(u -> nombres.put(u.getId(), u.getNombre()));

        List<Map<String, Object>> resp = new ArrayList<>();
        for (MensajeApoyo m : todos) {
            if (usuarioId.equals(m.getDeUsuarioId()) || usuarioId.equals(m.getParaUsuarioId())) {
                Map<String, Object> item = new HashMap<>();
                item.put("id", m.getId());
                item.put("deUsuarioId", m.getDeUsuarioId());
                item.put("paraUsuarioId", m.getParaUsuarioId());
                item.put("mensaje", m.getMensaje());
                item.put("creadoEn", m.getCreadoEn());
                item.put("deNombre", nombres.getOrDefault(m.getDeUsuarioId(), "Usuario"));
                item.put("paraNombre", nombres.getOrDefault(m.getParaUsuarioId(), "Usuario"));
                resp.add(item);
            }
        }
        resp.sort(Comparator.comparing(m -> String.valueOf(m.get("creadoEn"))));
        return ResponseEntity.ok(resp);
    }

    // Conversación entre dos usuarios
    @GetMapping("/entre/{usuarioA}/{usuarioB}")
    public ResponseEntity<?> entre(@PathVariable String usuarioA, @PathVariable String usuarioB) {
        List<MensajeApoyo> todos = mensajeApoyoRepository.findAll();
        Map<String, String> nombres = new HashMap<>();
        usuarioRepository.findAll().forEach(u -> nombres.put(u.getId(), u.getNombre()));

        List<Map<String, Object>> resp = new ArrayList<>();
        for (MensajeApoyo m : todos) {
            boolean aToB = usuarioA.equals(m.getDeUsuarioId()) && usuarioB.equals(m.getParaUsuarioId());
            boolean bToA = usuarioB.equals(m.getDeUsuarioId()) && usuarioA.equals(m.getParaUsuarioId());
            if (aToB || bToA) {
                Map<String, Object> item = new HashMap<>();
                item.put("id", m.getId());
                item.put("deUsuarioId", m.getDeUsuarioId());
                item.put("paraUsuarioId", m.getParaUsuarioId());
                item.put("mensaje", m.getMensaje());
                item.put("creadoEn", m.getCreadoEn());
                item.put("deNombre", nombres.getOrDefault(m.getDeUsuarioId(), "Usuario"));
                item.put("paraNombre", nombres.getOrDefault(m.getParaUsuarioId(), "Usuario"));
                resp.add(item);
            }
        }
        resp.sort(Comparator.comparing(m -> String.valueOf(m.get("creadoEn"))));
        return ResponseEntity.ok(resp);
    }

    @PostMapping
    public ResponseEntity<?> enviar(@RequestBody MensajeApoyo m) {
        m.setCreadoEn(java.time.LocalDateTime.now());
        return ResponseEntity.ok(mensajeApoyoRepository.save(m));
    }

    @GetMapping("/usuarios")
    public ResponseEntity<?> usuarios() {
        List<Usuario> todos = usuarioRepository.findAll();
        return ResponseEntity.ok(todos);
    }
}