import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  MdArrowBack,
  MdLocationOn,
  MdAccessTime,
  MdVerified,
  MdLink,
  MdDevices,
  MdMap,
  MdHourglassTop,
} from "react-icons/md";
import EventService from "../../services/EventService";

const EventDetail = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isRegistered, setIsRegistered] = useState(false);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    mins: 0,
    secs: 0,
  });

  useEffect(() => {
    const fetchEventData = async () => {
      try {
        setLoading(true);
        const response = await EventService.getEventById(id);
        if (response && response.data) {
          setEvent(response.data);
        }
      } catch (error) {
        console.error("Fetch Error:", error);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchEventData();
    window.scrollTo(0, 0);
  }, [id]);

  // COUNTDOWN LOGIC (Updated to work with event_date and event_time)
  useEffect(() => {
    if (!event) return;

    const timer = setInterval(() => {
      const rawDate = event.event_date.split("T")[0];
      const rawTime = event.event_time.split(" ")[0];
      const eventDateTime = new Date(`${rawDate}T${rawTime}:00`).getTime();
      const now = new Date().getTime();
      const distance = eventDateTime - now;

      if (distance < 0) {
        clearInterval(timer);
        setTimeLeft(null);
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor(
            (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
          ),
          mins: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          secs: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [event]);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="w-12 h-12 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );

  if (!event)
    return (
      <div className="h-screen flex items-center justify-center font-black uppercase text-gray-400">
        Protocol Not Found
      </div>
    );

  const isMeet =
    event.link?.includes("meet.google") || event.link?.includes("zoom.us");
  const themeStyles = isMeet
    ? "bg-green-50 border-green-600 text-green-700"
    : "bg-blue-50 border-blue-600 text-blue-700";
  const buttonStyles = isMeet
    ? "bg-green-600 hover:bg-black"
    : "bg-blue-600 hover:bg-black";

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-green-100">
      <nav className="border-b-2 border-black sticky top-0 bg-white z-50">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <Link
            to="/events"
            className="flex items-center gap-2 font-black text-xs uppercase tracking-widest hover:text-green-700 transition-colors"
          >
            <MdArrowBack /> Return
          </Link>
          <div className="flex items-center gap-4">
            {timeLeft ? (
              <div className="hidden md:flex items-center gap-3 border-l-2 border-black pl-4">
                <MdHourglassTop className="animate-spin-slow text-green-700" />
                <div className="flex gap-2 font-mono text-xs font-bold uppercase">
                  <span>{timeLeft.days}D</span>:<span>{timeLeft.hours}H</span>:
                  <span>{timeLeft.mins}M</span>:<span>{timeLeft.secs}S</span>
                </div>
              </div>
            ) : (
              <span className="text-[10px] font-black text-red-600 uppercase tracking-widest">
                Protocol Expired
              </span>
            )}
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-16">
          <aside className="lg:col-span-1 space-y-10 order-2 lg:order-1">
            <div className="border-l-4 border-black pl-6 py-2 space-y-8">
              <div>
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-2">
                  Schedule Date
                </label>
                <p className="text-2xl font-black uppercase tracking-tighter">
                  {new Date(event.event_date).toDateString()}
                </p>
              </div>
              <div>
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-2">
                  Format
                </label>
                <div className="flex items-center gap-2 font-black uppercase text-sm">
                  {event.format === "ONLINE" ? (
                    <>
                      <MdDevices className="text-blue-600" /> Online
                    </>
                  ) : (
                    <>
                      <MdMap className="text-orange-600" /> In-Person
                    </>
                  )}
                </div>
              </div>
            </div>
            <div className="bg-gray-50 border-2 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <h4 className="text-[10px] font-black uppercase tracking-widest mb-4 italic text-green-700">
                Event Address
              </h4>
              <div className="flex items-start gap-2">
                <MdLocationOn className="text-black mt-1" size={20} />
                <p className="text-sm font-bold uppercase leading-tight">
                  {event.location}
                </p>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-3 space-y-12 order-1 lg:order-2">
            <section>
              <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-[0.9] mb-10">
                {event.title}
              </h1>
              {event.link && (
                <div
                  className={`${themeStyles} border-2 p-6 flex flex-col md:flex-row justify-between items-center gap-6 mb-10`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`${isMeet ? "bg-green-600" : "bg-blue-600"} p-3 text-white`}
                    >
                      <MdLink size={24} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest opacity-70">
                        Access Protocol
                      </p>
                      <p className="text-sm font-mono font-bold truncate max-w-xs md:max-w-md">
                        {event.link}
                      </p>
                    </div>
                  </div>
                  <a
                    href={event.link}
                    target="_blank"
                    rel="noreferrer"
                    className={`${buttonStyles} text-white px-10 py-4 text-[10px] font-black uppercase tracking-widest transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]`}
                  >
                    Join Meeting
                  </a>
                </div>
              )}
              <div className="border-t-2 border-gray-100 pt-10">
                <label className="text-[10px] font-black text-green-700 uppercase tracking-[0.3em] block mb-6">
                  Briefing / Description
                </label>
                <p className="text-2xl font-medium text-gray-800 leading-relaxed font-serif italic border-l-4 border-gray-100 pl-8">
                  {event.description}
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default EventDetail;
