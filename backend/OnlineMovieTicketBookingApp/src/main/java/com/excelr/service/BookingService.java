package com.excelr.service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.excelr.entity.Booking;
import com.excelr.entity.Seat;
import com.excelr.entity.User;
import com.excelr.repo.BookingRepository;
import com.excelr.repo.SeatRepository;
import com.excelr.repo.UserRepository;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepo;

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private SeatRepository seatRepo;

    public Booking createBooking(Booking booking) {
        if(booking.getUser() == null || booking.getUser().getId() == null)
            throw new RuntimeException("User ID required");

        User user = userRepo.findById(booking.getUser().getId())
                .orElseThrow(() -> new RuntimeException("User not found"));
        booking.setUser(user);

        // mark seats as booked
        List<Seat> seats = booking.getSeats();
        List<Seat> bookedSeats = new ArrayList<>();

        for(Seat seat : seats){
            Seat s = seatRepo.findById(seat.getId())
                    .orElseThrow(() -> new RuntimeException("Seat not found"));

            if(s.isBooked())
                throw new RuntimeException("Seat already booked: " + s.getSeatNumber());

            s.setBooked(true);
            seatRepo.save(s);

            bookedSeats.add(s);
        }

        booking.setSeats(bookedSeats);
        booking.setBookingTime(LocalDateTime.now());
        booking.setTotalAmount(seats.size() * 200.0);

        return bookingRepo.save(booking);
    }

	public List<Booking> getAllBookings() {
		// TODO Auto-generated method stub
		return null;
	}
}
