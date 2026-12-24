package com.anemiacare.controller;

import com.anemiacare.model.*;
import com.anemiacare.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/familiar")
public class FamiliarController {

    @Autowired private UsuarioRepository usuarioRepository;
    @Autowired private PacienteRepository pacienteRepository;
    @Autowired private RegistroRepository registroRepository;
    @Autowired private NotificacionRepository notificacionRepository;
    @Autowired private MensajeApoyoRepository mensajeApoyoRepository;

    // Helper: encuentra el paciente (Rosa) y su usuario
    private Map<String, Object> resolverPacienteYRegistros() {
        Map<String, Object> resp = new HashMap<>();
        List<Usuario> pacientesUsuarios = usuarioRepository.findByRol("PACIENTE");
        Usuario pacienteUsuario = null;
        Paciente paciente = null;

        for (Usuario u : pacientesUsuarios) {
            Optional<Paciente> p = pacienteRepository.findByUsuarioId(u.getId());
            if (p.isPresent()) {
                pacienteUsuario = u;
                paciente = p.get();
                break;
            }
        }

        List<Registro> registros = paciente != null
                ? registroRepository.findByPacienteIdOrderByFechaDesc(paciente.getId())
                : List.of();

        long tomados = registros.stream().filter(r -> Boolean.TRUE.equals(r.getTomado())).count();
        int adherencia = registros.isEmpty() ? 0 : (int) ((tomados * 100) / registros.size());

        Double ultimaHb = registros.stream()
                .map(Registro::getHemoglobina)
                .filter(Objects::nonNull)
                .findFirst()
                .orElse(null);

        resp.put("pacientes", pacientesUsuarios);
        resp.put("pacienteUsuario", pacienteUsuario);
        resp.put("paciente", paciente);
        resp.put("registros", registros);
        resp.put("adherencia", adherencia);
        resp.put("ultimaHb", ultimaHb);
        resp.put("totalRegistros", registros.size());
        return resp;
    }

    @GetMapping("/dashboard")
    public ResponseEntity<?> dashboard() {
        return ResponseEntity.ok(resolverPacienteYRegistros());
    }

    @GetMapping("/paciente/{pacienteId}")
    public ResponseEntity<?> verPaciente(@PathVariable String pacienteId) {
        List<Registro> registros = registroRepository.findByPacienteIdOrderByFechaDesc(pacienteId);
        long tomados = registros.stream().filter(r -> Boolean.TRUE.equals(r.getTomado())).count();
        Map<String, Object> resp = new HashMap<>();
        resp.put("registros", registros);
        resp.put("adherencia", registros.isEmpty() ? 0 : (int) ((tomados * 100) / registros.size()));
        return ResponseEntity.ok(resp);
    }

    @PostMapping("/recordatorio")
    public ResponseEntity<?> enviarRecordatorio(@RequestBody Map<String, String> body) {
        String pacienteUsuarioId = body.get("pacienteUsuarioId");
        if (pacienteUsuarioId == null || pacienteUsuarioId.isBlank()) {
            List<Usuario> pacientes = usuarioRepository.findByRol("PACIENTE");
            if (!pacientes.isEmpty()) pacienteUsuarioId = pacientes.get(0).getId();
        }
        Notificacion n = new Notificacion();
        n.setUsuarioId(pacienteUsuarioId);
        n.setTitulo("Recordatorio de tu familiar");
        n.setMensaje("Tu familiar te recuerda que es hora de tu medicina.");
        n.setTipo("DOSIS");
        n.setLeida(false);
        notificacionRepository.save(n);
        return ResponseEntity.ok(Map.of("ok", true));
    }

    @GetMapping("/mensajes/{usuarioId}")
    public ResponseEntity<?> mensajes(@PathVariable String usuarioId) {
        // Devuelve todos los mensajes donde participa el usuario (familiar, paciente o doctor)
        List<MensajeApoyo> todos = mensajeApoyoRepository.findAll();
        List<MensajeApoyo> filtrados = new ArrayList<>();
        for (MensajeApoyo m : todos) {
            if (usuarioId.equals(m.getDeUsuarioId()) || usuarioId.equals(m.getParaUsuarioId())) {
                filtrados.add(m);
            }
        }
        // Adjuntar nombre del remitente y destinatario
        Map<String, String> nombres = new HashMap<>();
        usuarioRepository.findAll().forEach(u -> nombres.put(u.getId(), u.getNombre()));

        List<Map<String, Object>> resp = new ArrayList<>();
        for (MensajeApoyo m : filtrados) {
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
        return ResponseEntity.ok(resp);
    }

    @PostMapping("/mensajes")
    public ResponseEntity<?> enviarMensaje(@RequestBody MensajeApoyo m) {
        m.setCreadoEn(java.time.LocalDateTime.now());
        return ResponseEntity.ok(mensajeApoyoRepository.save(m));
    }
}