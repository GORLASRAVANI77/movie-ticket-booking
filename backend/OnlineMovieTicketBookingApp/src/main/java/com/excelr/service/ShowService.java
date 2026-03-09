package com.excelr.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.excelr.entity.Movie;
import com.excelr.entity.Screen;
import com.excelr.entity.Show;
import com.excelr.repo.MovieRepository;
import com.excelr.repo.ScreenRepository;
import com.excelr.repo.ShowRepository;

@Service
public class ShowService {

    @Autowired
    private ShowRepository showRepo;

    @Autowired
    private MovieRepository movieRepo;

    @Autowired
    private ScreenRepository screenRepo;

    public Show createShow(Show show) {
        if(show.getMovie() == null || show.getMovie().getId() == null)
            throw new RuntimeException("Movie ID required");
        if(show.getScreen() == null || show.getScreen().getId() == null)
            throw new RuntimeException("Screen ID required");

        Movie movie = movieRepo.findById(show.getMovie().getId()).orElseThrow(() -> new RuntimeException("Movie not found"));
        Screen screen = screenRepo.findById(show.getScreen().getId()).orElseThrow(() -> new RuntimeException("Screen not found"));

        show.setMovie(movie);
        show.setScreen(screen);

        return showRepo.save(show);
    }

    public List<Show> getAllShows() { return showRepo.findAll(); }
    public Show getShow(Long id) { return showRepo.findById(id).orElseThrow(() -> new RuntimeException("Show not found")); }

    public Show updateShow(Long id, Show s) {
        Show show = getShow(id);
        show.setShowTime(s.getShowTime());
        return showRepo.save(show);
    }

    public void deleteShow(Long id) { showRepo.delete(getShow(id)); }

    public List<Show> getUpcomingShows() { return showRepo.findByShowTimeAfter(LocalDateTime.now()); }
}