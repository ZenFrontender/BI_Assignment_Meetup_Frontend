import { useParams } from "react-router-dom";
import Header from "../components/Header";
import useFetch from "../useFetch";

const EventDetails = () => {
  const eventId = useParams().eventId;
  // console.log(eventId);
  const url = `https://bi-assignment-meetup-backend.vercel.app/event/details/${eventId}`;
  const { data, error } = useFetch(url);
  console.log(data?.event);
  if (error)
    console.log(
      "Some error occured while fetching event data. Please check logs",
      error
    );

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
    <>
      <Header />
      <main className="bg-body-secondary">
        <div className="container py-4">
          <div>
            {error ? (
              <h1>
                <strong>Error Fetching Data. Please try again.</strong>
              </h1>
            ) : data ? (
              <div className="row justify-content-between">
                <div className="col-md-7 pe-5">
                  <h1>
                    <strong>{data.event.title}</strong>
                  </h1>
                  <p className="mb-0 pb-0">Hosted By:</p>
                  <strong className="mt-0 pt-0">{data.event.hostedBy}</strong>
                  <div className="my-4">
                    <img
                      src={data.event.imageUrl}
                      alt="bg-img"
                      className="img-fluid"
                    />
                  </div>
                  <h3 className="mb-3">
                    <strong>Details:</strong>
                  </h3>
                  <p className="mb-4">{data.event.description}</p>
                  <div className="my-4">
                    <h3 className="mb-3">
                      <strong>Additional Information:</strong>
                    </h3>
                    <p>
                      <strong>Dress Code:</strong>{" "}
                      {data.event.additionalInfo.dressCode}
                    </p>
                    <p>
                      <strong>Age Restrictions:</strong>{" "}
                      {data.event.additionalInfo.age}
                    </p>
                  </div>
                  <h3>
                    <strong>Event tags:</strong>
                  </h3>
                  <div className="my-3">
                    <button className="btn btn-danger px-4 me-4">
                      {data.event.tags[0]}
                    </button>
                    <button className="btn btn-danger px-4 me-4">
                      {data.event.tags[1]}
                    </button>
                  </div>
                </div>
                <div className="col-md-4 p-2">
                  <div className="bg-white rounded p-3">
                    <div className="d-flex align-items-center mb-4">
                      <div className="me-3">🕛</div>
                      <div>
                        <span>{formatDate(data.event.sessionStartTime)}</span>{" "}
                        <br />
                        <span>{formatDate(data.event.sessionEndTime)}</span>
                      </div>
                    </div>
                    <div className="d-flex align-items-center mb-4">
                      <div className="me-3">📍</div>
                      <div>
                        <span>{data.event.eventLocation.address}</span>
                      </div>
                    </div>
                    <div className="d-flex align-items-center mb-3">
                      <div className="me-3">💵</div>
                      <div>
                        <span>
                          <span>₹</span> {data.event.pricing}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="my-5">
                    <h3>
                      <strong>Speakers: (2)</strong>
                    </h3>
                    <div className="d-flex justify-content-between align-items-center mt-5 mb-4">
                      <div className="bg-white rounded text-center p-3">
                        <img
                          src="https://randomuser.me/api/portraits/men/40.jpg"
                          alt="profile"
                          className="img-fluid rounded-circle mb-2"
                        />
                        <div>
                          <strong>{data.event.speakerName[0]}</strong>
                          <p className="p-0 m-0">
                            {data.event.speakerDesignation[0]}
                          </p>
                        </div>
                      </div>
                      <div className="bg-white rounded text-center p-3">
                        <img
                          src="https://randomuser.me/api/portraits/men/40.jpg"
                          alt="profile"
                          className="img-fluid rounded-circle mb-2"
                        />
                        <div>
                          <strong>{data.event.speakerName[1]}</strong>
                          <p className="p-0 m-0">
                            {data.event.speakerDesignation[1]}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="d-flex justify-content-center">
                      <button className="btn btn-danger px-5">RSVP</button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <h1>Loading...</h1>
            )}
          </div>
        </div>
      </main>
    </>
  );
};

export default EventDetails;
