package com.excelr.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.excelr.entity.Movie;
import com.excelr.repo.MovieRepository;

@Service
public class MovieService {
    @Autowired
    private MovieRepository movieRepo;

    public Movie createMovie(Movie movie) { return movieRepo.save(movie); }
    public List<Movie> getAllMovies() { return movieRepo.findAll(); }
    public Movie getMovie(Long id) { return movieRepo.findById(id).orElseThrow(() -> new RuntimeException("Movie not found")); }
    public Movie updateMovie(Long id, Movie m) {
        Movie movie = getMovie(id);
        movie.setName(m.getName());
        movie.setDuration(m.getDuration());
        return movieRepo.save(movie);
    }
    public void deleteMovie(Long id) { movieRepo.delete(getMovie(id)); }
}