package com.busgo;

import java.util.LinkedHashMap;
import java.util.Map;
import java.util.regex.Pattern;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

@SpringBootApplication
@RestController
@CrossOrigin(originPatterns = {
    "https://*.vercel.app",
    "http://localhost:*"
})
@RequestMapping("/api/data")
public class BusGoApplication {
    private static final Pattern VALID_KEY = Pattern.compile("^[a-zA-Z0-9_-]{1,60}$");
    private final JdbcTemplate db;

    public BusGoApplication(JdbcTemplate db) { this.db = db; }

    public static void main(String[] args) { SpringApplication.run(BusGoApplication.class, args); }

    @GetMapping
    public Map<String, String> all() {
        Map<String, String> result = new LinkedHashMap<>();
        db.query("SELECT name, content FROM busgo_data", rs -> { result.put(rs.getString(1), rs.getString(2)); });
        return result;
    }

    // Replaces the row, so a replaced image is removed from the database.
    @PutMapping("/{name}")
    @Transactional
    public ResponseEntity<Void> save(@PathVariable String name, @RequestBody(required = false) String json) {
        if (name == null || !VALID_KEY.matcher(name).matches() || json == null || json.isBlank()) {
            return ResponseEntity.badRequest().build();
        }
        if (db.update("UPDATE busgo_data SET content = ? WHERE name = ?", json, name) == 0) {
            db.update("INSERT INTO busgo_data (name, content) VALUES (?, ?)", name, json);
        }
        return ResponseEntity.ok().build();
    }
}
