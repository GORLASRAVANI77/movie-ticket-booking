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

import com.excelr.entity.Screen;
import com.excelr.service.ScreenService;

@RestController
@RequestMapping("/screens")
public class ScreenController {

    @Autowired
    private ScreenService screenService;

    @PostMapping
    public Screen createScreen(@RequestBody Screen screen) { return screenService.createScreen(screen); }

    @GetMapping
    public List<Screen> getAllScreens() { return screenService.getAllScreens(); }

    @GetMapping("/{id}")
    public Screen getScreen(@PathVariable Long id) { return screenService.getScreen(id); }

    @PutMapping("/{id}")
    public Screen updateScreen(@PathVariable Long id, @RequestBody Screen screen) { return screenService.updateScreen(id, screen); }

    @DeleteMapping("/{id}")
    public void deleteScreen(@PathVariable Long id) { screenService.deleteScreen(id); }
}