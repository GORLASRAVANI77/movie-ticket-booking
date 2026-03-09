package com.excelr.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.excelr.entity.Theatre;
import com.excelr.service.TheatreService;

@RestController
@RequestMapping("/theatres")
public class TheatreController {

    @Autowired
    private TheatreService theatreService;

    @PostMapping
    public Theatre createTheatre(@RequestBody Theatre theatre) { return theatreService.createTheatre(theatre); }

    @GetMapping
    public List<Theatre> getAllTheatres() { return theatreService.getAllTheatres(); }

    @GetMapping("/{id}")
    public Theatre getTheatre(@PathVariable Long id) { return theatreService.getTheatre(id); }

    @PutMapping("/{id}")
    public Theatre updateTheatre(@PathVariable Long id, @RequestBody Theatre theatre) { return theatreService.updateTheatre(id, theatre); }

    @DeleteMapping("/{id}")
    public void deleteTheatre(@PathVariable Long id) { theatreService.deleteTheatre(id); }
}