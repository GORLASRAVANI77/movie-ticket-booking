export const buildTicketText = (booking) => {
  return [
    "CINEBOOK E-TICKET",
    "-----------------------------",
    `Ticket ID: ${booking.id}`,
    `Customer: ${booking.customer}`,
    `Movie: ${booking.movieTitle}`,
    `City: ${booking.city}`,
    `Theatre: ${booking.theatre}`,
    `Show Time: ${booking.time}`,
    `Date: ${booking.date}`,
    `Seats: ${booking.seats.join(", ")}`,
    `Payment Method: ${booking.paymentMethod}`,
    `Total: Rs ${booking.totalAmount}`,
    "-----------------------------",
    "Enjoy your show"
  ].join("\n");
};

export const downloadTicket = (booking) => {
  if (!booking) return;

  const blob = new Blob([buildTicketText(booking)], { type: "text/plain;charset=utf-8" });
  const objectUrl = URL.createObjectURL(blob);

  const anchor = document.createElement("a");
  anchor.href = objectUrl;
  anchor.download = `ticket-${booking.id}.txt`;
  anchor.click();

  URL.revokeObjectURL(objectUrl);
};
