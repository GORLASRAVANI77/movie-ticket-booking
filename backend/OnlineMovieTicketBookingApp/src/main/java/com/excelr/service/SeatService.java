package com.excelr.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.excelr.entity.Seat;
import com.excelr.entity.Show;
import com.excelr.repo.SeatRepository;
import com.excelr.repo.ShowRepository;

@Service
public class SeatService {

    @Autowired
    private SeatRepository seatRepo;

    @Autowired
    private ShowRepository showRepo;

    public Seat createSeat(Seat seat) {
        if(seat.getShow() == null || seat.getShow().getId() == null)
            throw new RuntimeException("Show ID required");

        Show show = showRepo.findById(seat.getShow().getId())
                .orElseThrow(() -> new RuntimeException("Show not found"));

        seat.setShow(show);
        return seatRepo.save(seat);
    }

    public List<Seat> getAllSeats() { return seatRepo.findAll(); }
}