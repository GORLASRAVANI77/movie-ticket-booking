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

import com.excelr.entity.Show;
import com.excelr.service.ShowService;

@RestController
@RequestMapping("/shows")
public class ShowController {

    @Autowired
    private ShowService showService;

    @PostMapping
    public Show createShow(@RequestBody Show show) { return showService.createShow(show); }

    @GetMapping
    public List<Show> getAllShows() { return showService.getAllShows(); }

    @GetMapping("/{id}")
    public Show getShow(@PathVariable Long id) { return showService.getShow(id); }

    @PutMapping("/{id}")
    public Show updateShow(@PathVariable Long id, @RequestBody Show show) { return showService.updateShow(id, show); }

    @DeleteMapping("/{id}")
    public void deleteShow(@PathVariable Long id) { showService.deleteShow(id); }
}