package com.excelr.service;


import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.excelr.entity.Theatre;
import com.excelr.repo.TheatreRepository;

@Service
public class TheatreService {
    @Autowired
    private TheatreRepository theatreRepo;

    public Theatre createTheatre(Theatre theatre) { return theatreRepo.save(theatre); }
    public List<Theatre> getAllTheatres() { return theatreRepo.findAll(); }
    public Theatre getTheatre(Long id) { return theatreRepo.findById(id).orElseThrow(() -> new RuntimeException("Theatre not found")); }
    public Theatre updateTheatre(Long id, Theatre t) {
        Theatre theatre = getTheatre(id);
        theatre.setName(t.getName());
        theatre.setLocation(t.getLocation());
        return theatreRepo.save(theatre);
    }
    public void deleteTheatre(Long id) { theatreRepo.delete(getTheatre(id)); }
}