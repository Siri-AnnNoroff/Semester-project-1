"use strict";

const eventSelection = document.querySelector("#event");
const tickets = document.querySelector("#tickets");
const date = document.querySelector("#date");
const message = document.querySelector("#message");

date.min = new Date().toLocaleDateString("en-CA");

function requiredFields() {
  const isBooking = eventSelection.value !== "general";
  tickets.required = isBooking;
  date.required = isBooking;
  message.required = !isBooking;
}

eventSelection.addEventListener("change", requiredFields);
requiredFields();

date.addEventListener("input", () => {
  const closed = date.valueAsDate && date.valueAsDate.getUTCDay() === 1;
  date.setCustomValidity(closed ? "The museum is closed on Mondays." : "");
});
