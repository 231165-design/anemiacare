package com.anemiacare.controller;

import com.anemiacare.model.*;
import com.anemiacare.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.*;

@RestController
@RequestMapping("/api/paciente")
public class PacienteController {

    @Autowired private RegistroRepository registroRepository;
    @Autowired private UsuarioRepository usuarioRepository;
    @Autowired private PacienteRepository pacienteRepository;
    @Autowired private ObservacionMedicaRepository obsRepository;
    @Autowired private MensajeApoyoRepository mensajeApoyoRepository;

    @PostMapping("/dosis")
    public ResponseEntity<Registro> registrarDosis(@RequestBody Registro registro) {
        registro.setFecha(LocalDate.now());
        return ResponseEntity.ok(registroRepository.save(registro));
    }

    @PostMapping("/sintomas")
    public ResponseEntity<Registro> guardarSintomas(@RequestBody Registro registro) {
        registro.setTomado(true);
        registro.setEstado("TOMADO");
        registro.setFecha(LocalDate.now());
        return ResponseEntity.ok(registroRepository.save(registro));
    }

    @GetMapping("/progreso/{pacienteId}")
    public ResponseEntity<Map<String, Object>> obtenerProgreso(@PathVariable String pacienteId) {
        List<Registro> registros = registroRepository.findByPacienteIdOrderByFechaDesc(pacienteId);
        Map<String, Object> response = new HashMap<>();
        response.put("registros", registros);
        long tomados = registros.stream().filter(r -> Boolean.TRUE.equals(r.getTomado())).count();
        response.put("adherenciaPorcentaje", registros.isEmpty() ? 0 : (int) ((tomados * 100) / registros.size()));
        response.put("rachaDias", registros.isEmpty() ? 0 : 6);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/perfil/{usuarioId}")
    public ResponseEntity<?> perfil(@PathVariable String usuarioId) {
        Optional<Usuario> u = usuarioRepository.findById(usuarioId);
        if (u.isEmpty()) return ResponseEntity.notFound().build();
        Optional<Paciente> p = pacienteRepository.findByUsuarioId(usuarioId);
        Map<String, Object> resp = new HashMap<>();
        resp.put("usuario", u.get());
        resp.put("paciente", p.orElse(null));
        return ResponseEntity.ok(resp);
    }

    // MENSAJES DEL PACIENTE (con familiar y doctor)
    @GetMapping("/mensajes/{usuarioId}")
    public ResponseEntity<?> mensajes(@PathVariable String usuarioId) {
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
        return ResponseEntity.ok(resp);
    }

    @PostMapping("/mensajes")
    public ResponseEntity<?> enviarMensaje(@RequestBody MensajeApoyo m) {
        m.setCreadoEn(java.time.LocalDateTime.now());
        return ResponseEntity.ok(mensajeApoyoRepository.save(m));
    }
}