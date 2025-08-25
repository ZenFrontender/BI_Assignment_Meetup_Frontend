import { NavLink } from "react-router-dom";
import { useState, useEffect } from "react";

const EventList = ({ data, error, setFinalData, completeData }) => {
  if (error) console.log("Error occurred in fetching data..", error);

  function selectHandler(event) {
    //console.log(completeData);
    if (event.target.value === "All")
      setFinalData([...completeData.eventsData]);
    else
      setFinalData(
        completeData.eventsData.filter(
          (eventValue) => eventValue.type === event.target.value
        )
      );
  }

  function formatDate(dateString) {
    const date = new Date(dateString);

    const months = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];

    const day = date.getUTCDate();
    const month = months[date.getUTCMonth()];
    const hours = date.getUTCHours();
    const minutes = date.getUTCMinutes();

    // Get ordinal suffix
    const getOrdinal = (n) => {
      if (n > 3 && n < 21) return "th";
      switch (n % 10) {
        case 1:
          return "st";
        case 2:
          return "nd";
        case 3:
          return "rd";
        default:
          return "th";
      }
    };

    // Format hours for AM/PM
    const hour12 = hours % 12 === 0 ? 12 : hours % 12;
    const ampm = hours < 12 ? "AM" : "PM";
    const minuteStr = minutes.toString().padStart(2, "0");

    return `${month} ${day}${getOrdinal(
      day
    )} at ${hour12}:${minuteStr} ${ampm}`;
  }

  return (
    <div className="bg-body-secondary py-4 px-3">
      <div className="container ">
        <div className="d-flex justify-content-between align-items-center">
          <h1>
            <strong>Meetup Events</strong>
          </h1>
          <div>
            <select
              id="event-type"
              className="form-select"
              onChange={selectHandler}
            >
              <option value="All">All</option>
              <option value="Online">Online</option>
              <option value="Offline">Offline</option>
            </select>
          </div>
        </div>
        <div id="event-cards">
          <div className="row justify-content-center my-4">
            {data?.length > 0 && !error ? (
              data.map((event) => (
                <div
                  className="card rounded px-0 col-md-4 my-2 mx-4 text-center"
                  style={{ width: "22rem" }}
                  key={event._id}
                >
                  <img
                    src={event.imageUrl}
                    className="card-img-top img-fluid"
                    alt="card-img"
                  />
                  <div className="card-body">
                    <h5 className="card-title m-1">{event.title}</h5>
                    <p className="card-text m-1">
                      {formatDate(event.sessionStartTime)}
                    </p>
                    {event.type == "Online" ? (
                      <button className="btn btn-success">Online</button>
                    ) : (
                      <button className="btn btn-outline-secondary">
                        Offline
                      </button>
                    )}
                  </div>
                  <NavLink
                    className="btn btn-primary m-3"
                    to={`/event/${event._id}`}
                  >
                    Check Details
                  </NavLink>
                </div>
              ))
            ) : error ? (
              <h2>Some error occurred in fetching data.</h2>
            ) : (
              <h2>Loading...</h2>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventList;
