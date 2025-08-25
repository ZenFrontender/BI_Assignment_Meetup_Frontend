import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import Header from "./components/Header";
import EventList from "./components/EventList";
import useFetch from "./useFetch";
import { useState, useEffect } from "react";

function App() {
  const url = "https://bi-assignment-meetup-backend.vercel.app/events";
  const { data, error } = useFetch(url);
  console.log(data);
  const [finalData, setFinalData] = useState("");
  const searchHandlerFilter = (value) => {
    setFinalData(
      data.eventsData.filter(
        (event) =>
          event.title.toLowerCase().includes(value) ||
          event.tags.join(" ").toLowerCase().includes(value) ||
          event.type.toLowerCase().includes(value)
      )
    );
  };

  useEffect(() => {
    if (data) setFinalData(data.eventsData);
  }, [data]);

  return (
    <section>
      <Header searchHandlerFilter={searchHandlerFilter} />
      <EventList
        data={finalData}
        completeData={data}
        setFinalData={setFinalData}
        error={error}
      />
    </section>
  );
}

export default App;
