package com.excelr.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.excelr.entity.Screen;
import com.excelr.entity.Theatre;
import com.excelr.repo.ScreenRepository;
import com.excelr.repo.TheatreRepository;

@Service
public class ScreenService {

    @Autowired
    private ScreenRepository screenRepo;

    @Autowired
    private TheatreRepository theatreRepo;

    public Screen createScreen(Screen screen) {
        if(screen.getTheatre() == null || screen.getTheatre().getId() == null)
            throw new RuntimeException("Theatre ID required");
        Theatre theatre = theatreRepo.findById(screen.getTheatre().getId())
                .orElseThrow(() -> new RuntimeException("Theatre not found"));
        screen.setTheatre(theatre);
        return screenRepo.save(screen);
    }

    public List<Screen> getAllScreens() { return screenRepo.findAll(); }

    public Screen getScreen(Long id) { return screenRepo.findById(id).orElseThrow(() -> new RuntimeException("Screen not found")); }

    public Screen updateScreen(Long id, Screen s) {
        Screen screen = getScreen(id);
        screen.setName(s.getName());
        screen.setTotalSeats(s.getTotalSeats());
        return screenRepo.save(screen);
    }

    public void deleteScreen(Long id) { screenRepo.delete(getScreen(id)); }
}