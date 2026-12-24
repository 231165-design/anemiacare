package com.anemiacare.controller;

import com.anemiacare.model.*;
import com.anemiacare.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/doctor")
public class DoctorController {

    @Autowired private UsuarioRepository usuarioRepository;
    @Autowired private PacienteRepository pacienteRepository;
    @Autowired private RegistroRepository registroRepository;
    @Autowired private ObservacionMedicaRepository obsRepository;
    @Autowired private NotificacionRepository notificacionRepository;
    @Autowired private MensajeApoyoRepository mensajeApoyoRepository;

    @GetMapping("/dashboard")
    public ResponseEntity<?> dashboard() {
        List<Usuario> pacientes = usuarioRepository.findByRol("PACIENTE");
        List<Map<String, Object>> lista = new ArrayList<>();
        for (Usuario u : pacientes) {
            Optional<Paciente> p = pacienteRepository.findByUsuarioId(u.getId());
            List<Registro> regs = p.isPresent()
                    ? registroRepository.findByPacienteIdOrderByFechaDesc(p.get().getId())
                    : List.of();
            long tomados = regs.stream().filter(r -> Boolean.TRUE.equals(r.getTomado())).count();
            int adherencia = regs.isEmpty() ? 0 : (int) ((tomados * 100) / regs.size());
            Double ultimaHb = regs.stream()
                    .map(Registro::getHemoglobina)
                    .filter(Objects::nonNull)
                    .findFirst().orElse(null);
            Map<String, Object> item = new HashMap<>();
            item.put("id", u.getId());
            item.put("nombre", u.getNombre());
            item.put("email", u.getEmail());
            item.put("dni", u.getDni());
            item.put("edad", p.map(Paciente::getEdad).orElse(null));
            item.put("diagnostico", p.map(Paciente::getDiagnostico).orElse(null));
            item.put("adherencia", adherencia);
            item.put("ultimaHb", ultimaHb);
            item.put("totalRegistros", regs.size());
            lista.add(item);
        }
        Map<String, Object> resp = new HashMap<>();
        resp.put("totalPacientes", pacientes.size());
        resp.put("pacientes", lista);
        return ResponseEntity.ok(resp);
    }

    @GetMapping("/paciente/{usuarioId}")
    public ResponseEntity<?> ficha(@PathVariable String usuarioId) {
        Optional<Usuario> u = usuarioRepository.findById(usuarioId);
        if (u.isEmpty()) return ResponseEntity.notFound().build();
        Optional<Paciente> p = pacienteRepository.findByUsuarioId(usuarioId);
        List<Registro> registros = p.isPresent()
                ? registroRepository.findByPacienteIdOrderByFechaDesc(p.get().getId())
                : List.of();
        List<ObservacionMedica> obs = p.isPresent()
                ? obsRepository.findByPacienteIdOrderByFechaDesc(p.get().getId())
                : List.of();
        long tomados = registros.stream().filter(r -> Boolean.TRUE.equals(r.getTomado())).count();
        int adherencia = registros.isEmpty() ? 0 : (int) ((tomados * 100) / registros.size());
        Double ultimaHb = registros.stream()
                .map(Registro::getHemoglobina)
                .filter(Objects::nonNull)
                .findFirst().orElse(null);

        Map<String, Object> resp = new HashMap<>();
        resp.put("usuario", u.get());
        resp.put("paciente", p.orElse(null));
        resp.put("registros", registros);
        resp.put("observaciones", obs);
        resp.put("adherencia", adherencia);
        resp.put("ultimaHb", ultimaHb);
        return ResponseEntity.ok(resp);
    }

    @PostMapping("/observacion")
    public ResponseEntity<ObservacionMedica> guardarObservacion(@RequestBody ObservacionMedica obs) {
        obs.setFecha(java.time.LocalDateTime.now());
        return ResponseEntity.ok(obsRepository.save(obs));
    }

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