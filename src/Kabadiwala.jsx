import Kabadiwala from "./Kabadiwala";
import {
  MapPin,
  Star,
  Clock,
  Navigation,
  Phone,
  CalendarDays,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react";

function Kabadiwala({ onBack }) {
  const collectors = [
    {
      name: "Green Earth Kabadi",
      distance: "1.2 km",
      rating: "4.8",
      time: "Available Now",
      service: "Electronics • Mobile • Laptop",
      phone: "+91 98765 43210",
    },
    {
      name: "EcoRecycle Center",
      distance: "2.4 km",
      rating: "4.7",
      time: "Available Today",
      service: "E-Waste • Appliances • Batteries",
      phone: "+91 87654 32109",
    },
    {
      name: "Smart Scrap Solutions",
      distance: "3.1 km",
      rating: "4.9",
      time: "Available Now",
      service: "Mobile • Laptop • TV • PCB",
      phone: "+91 76543 21098",
    },
  ];

  return (
    <div className="scanner-page">

      <button className="scan-again" onClick={onBack}>
        <ArrowLeft size={18} />
        Back to AI Analysis
      </button>

      <div className="scanner-header">
        <div>
          <div className="scanner-label">
            <MapPin size={16} />
            VERIFIED COLLECTION NETWORK
          </div>

          <h1>Nearby Kabadiwalas</h1>

          <p>
            Choose a verified collector to schedule pickup of your
            e-waste.
          </p>
        </div>

        <div className="ai-status">
          <span className="status-dot"></span>
          3 Collectors Nearby
        </div>
      </div>

      <div
        style={{
          background: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: "18px",
          padding: "18px 22px",
          marginBottom: "20px",
          display: "flex",
          alignItems: "center",
          gap: "12px",
        }}
      >
        <MapPin size={22} color="#65a30d" />

        <div>
          <strong style={{ color: "#0f172a" }}>
            Pickup Location
          </strong>

          <div style={{ color: "#64748b", marginTop: "3px" }}>
            Your selected pickup location
          </div>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gap: "16px",
        }}
      >
        {collectors.map((collector, index) => (
          <div
            key={index}
            style={{
              background: "#ffffff",
              border: "1px solid #e2e8f0",
              borderRadius: "20px",
              padding: "22px",
              boxShadow: "0 8px 25px rgba(15,23,42,0.05)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: "20px",
                flexWrap: "wrap",
              }}
            >
              <div style={{ display: "flex", gap: "15px" }}>
                <div
                  style={{
                    width: "52px",
                    height: "52px",
                    borderRadius: "15px",
                    background: "#ecfccb",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#4d7c0f",
                  }}
                >
                  <RecycleIcon />
                </div>

                <div>
                  <h2
                    style={{
                      margin: 0,
                      color: "#0f172a",
                      fontSize: "19px",
                    }}
                  >
                    {collector.name}
                  </h2>

                  <p
                    style={{
                      margin: "6px 0",
                      color: "#64748b",
                      fontSize: "13px",
                    }}
                  >
                    {collector.service}
                  </p>

                  <div
                    style={{
                      display: "flex",
                      gap: "16px",
                      flexWrap: "wrap",
                      marginTop: "10px",
                      fontSize: "13px",
                    }}
                  >
                    <span>
                      <MapPin size={14} /> {collector.distance}
                    </span>

                    <span>
                      <Star size={14} /> {collector.rating}
                    </span>

                    <span style={{ color: "#16a34a" }}>
                      <Clock size={14} /> {collector.time}
                    </span>
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "9px",
                }}
              >
                <button
                  className="pickup-btn"
                  onClick={() =>
                    alert(
                      `Pickup request sent to ${collector.name}`
                    )
                  }
                >
                  <CalendarDays size={18} />
                  Schedule Pickup
                </button>

                <button
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "7px",
                    padding: "10px 15px",
                    borderRadius: "10px",
                    border: "1px solid #cbd5e1",
                    background: "#ffffff",
                    color: "#475569",
                    cursor: "pointer",
                  }}
                  onClick={() =>
                    alert(`Calling ${collector.phone}`)
                  }
                >
                  <Phone size={16} />
                  Contact
                </button>
              </div>
            </div>

            <div
              style={{
                marginTop: "17px",
                paddingTop: "15px",
                borderTop: "1px solid #f1f5f9",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                color: "#15803d",
                fontSize: "13px",
                fontWeight: "600",
              }}
            >
              <CheckCircle2 size={16} />
              Verified Collector
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: "22px",
          padding: "20px",
          borderRadius: "18px",
          background: "#0f172a",
          color: "#ffffff",
          display: "flex",
          alignItems: "center",
          gap: "12px",
        }}
      >
        <Navigation size={22} color="#bef264" />

        <div>
          <strong>Smart Pickup Matching</strong>

          <div
            style={{
              marginTop: "4px",
              color: "#94a3b8",
              fontSize: "13px",
            }}
          >
            Collectors are matched using distance, availability
            and e-waste category.
          </div>
        </div>
      </div>

    </div>
  );
}

function RecycleIcon() {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M7 19H5a2 2 0 0 1-1.7-3l2-3.5" />
      <path d="m5 12 2.5 4H13" />
      <path d="M17 5h2a2 2 0 0 1 1.7 3l-2 3.5" />
      <path d="m19 12-2.5-4H11" />
      <path d="m9 3-1 2 3 5" />
      <path d="m15 21 1-2-3-5" />
    </svg>
  );
}

export default Kabadiwala;