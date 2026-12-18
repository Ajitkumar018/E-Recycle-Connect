import "./Scanner.css";
import { useState } from "react";
import {
  Upload,
  Camera,
  Sparkles,
  Smartphone,
  CheckCircle2,
  Recycle,
  Wrench,
  IndianRupee,
  ArrowRight,
  ShieldCheck,
  RotateCcw,
  MapPin,
  Star,
  Clock,
  Phone,
  CalendarDays,
  Navigation,
  ArrowLeft,
  X,
} from "lucide-react";

function Scanner({ onOpenPassport }) {
  const [image, setImage] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  // New states
  const [showKabadiwala, setShowKabadiwala] = useState(false);
  const [selectedCollector, setSelectedCollector] = useState(null);
  const [showSchedule, setShowSchedule] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const [pickupDate, setPickupDate] = useState("");
  const [pickupTime, setPickupTime] = useState("");

  const collectors = [
    {
      id: 1,
      name: "Green Earth Kabadi",
      distance: "1.2 km",
      rating: "4.8",
      time: "Available Now",
      service: "Mobile • Laptop • Electronics",
      phone: "+91 98765 43210",
    },
    {
      id: 2,
      name: "EcoRecycle Center",
      distance: "2.4 km",
      rating: "4.7",
      time: "Available Today",
      service: "E-Waste • Appliances • Batteries",
      phone: "+91 87654 32109",
    },
    {
      id: 3,
      name: "Smart Scrap Solutions",
      distance: "3.1 km",
      rating: "4.9",
      time: "Available Now",
      service: "Mobile • Laptop • TV • PCB",
      phone: "+91 76543 21098",
    },
  ];

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      alert("Image size should be less than 10 MB.");
      return;
    }

    const imageUrl = URL.createObjectURL(file);

    setImage(imageUrl);
    setResult(null);
    setShowKabadiwala(false);
    setSelectedCollector(null);
    setShowSchedule(false);
    setBookingConfirmed(false);
  };

  const analyzeDevice = () => {
    if (!image) return;

    setAnalyzing(true);
    setResult(null);

    setTimeout(() => {
      setAnalyzing(false);

      setResult({
        device: "Samsung Galaxy Smartphone",
        category: "Mobile Phone",
        condition: "Good",
        value: "₹4,200",
        confidence: "94%",
        decision: "Refurbish",
        repairCost: "₹850",
      });
    }, 2200);
  };

  const resetScanner = () => {
    setImage(null);
    setResult(null);
    setAnalyzing(false);
    setShowKabadiwala(false);
    setSelectedCollector(null);
    setShowSchedule(false);
    setBookingConfirmed(false);
    setPickupDate("");
    setPickupTime("");
  };

  const openKabadiwalas = () => {
    setShowKabadiwala(true);
    setSelectedCollector(null);
    setShowSchedule(false);
    setBookingConfirmed(false);
  };

  const goBackToResult = () => {
    setShowKabadiwala(false);
    setSelectedCollector(null);
    setShowSchedule(false);
    setBookingConfirmed(false);
  };

  const selectCollector = (collector) => {
    setSelectedCollector(collector);
    setShowSchedule(true);
    setBookingConfirmed(false);
  };

  const confirmPickup = () => {
  if (!pickupDate || !pickupTime) {
    alert("Please select pickup date and time.");
    return;
  }

  // Create E-Waste Passport data
  const passportData = {
    passportId: "EW-BPL-2026-000145",

    device: result?.device || "Electronic Device",

    category: result?.category || "E-Waste",

    condition: result?.condition || "Unknown",

    estimatedValue: result?.value || "₹0",

    repairCost: result?.repairCost || "₹0",

    collectionDate: pickupDate,

    pickupTime: pickupTime,

    location: "Balaghat, Madhya Pradesh",

    collector: selectedCollector?.name || "Verified Collector",

    collectorRating: selectedCollector?.rating || "4.8",

    finalOutcome:
      result?.decision === "Refurbish"
        ? "Refurbished"
        : "Recycling",

    status: "Pickup Scheduled",
  };

  // Save Passport data in browser
  localStorage.setItem(
    "ewastePassport",
    JSON.stringify(passportData)
  );

  // Show booking confirmation
  setBookingConfirmed(true);
};
  // =========================================
  // KABADIWALA SCREEN
  // =========================================

  if (showKabadiwala) {
    return (
      <div className="scanner-page">

        {/* Back Button */}
        <button
          className="scan-again"
          onClick={goBackToResult}
          style={{
            margin: "0 0 20px 0",
          }}
        >
          <ArrowLeft size={18} />
          Back to AI Analysis
        </button>

        {/* Header */}
        <div className="scanner-header">
          <div>
            <div className="scanner-label">
              <MapPin size={16} />
              VERIFIED COLLECTION NETWORK
            </div>

            <h1>Nearby Kabadiwalas</h1>

            <p>
              Choose a verified collector near you and schedule
              a convenient e-waste pickup.
            </p>
          </div>

          <div className="ai-status">
            <span className="status-dot"></span>
            {collectors.length} Collectors Nearby
          </div>
        </div>

        {/* Location */}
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

            <div
              style={{
                color: "#64748b",
                marginTop: "4px",
                fontSize: "14px",
              }}
            >
              Balaghat, Madhya Pradesh
            </div>
          </div>

          <span
            style={{
              marginLeft: "auto",
              padding: "7px 12px",
              background: "#f0fdf4",
              color: "#15803d",
              borderRadius: "20px",
              fontSize: "12px",
              fontWeight: "700",
            }}
          >
            Location Ready
          </span>
        </div>

        {/* Scanned Item */}
        {result && (
          <div
            style={{
              background: "#0f172a",
              borderRadius: "18px",
              padding: "18px 22px",
              marginBottom: "20px",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              gap: "15px",
            }}
          >
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "14px",
                background: "rgba(190,242,100,0.15)",
                color: "#bef264",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Smartphone size={24} />
            </div>

            <div>
              <div
                style={{
                  fontSize: "11px",
                  color: "#94a3b8",
                  fontWeight: "800",
                  letterSpacing: "1px",
                }}
              >
                ITEM FOR PICKUP
              </div>

              <strong>{result.device}</strong>

              <div
                style={{
                  color: "#94a3b8",
                  fontSize: "13px",
                  marginTop: "3px",
                }}
              >
                {result.condition} • Estimated value {result.value}
              </div>
            </div>
          </div>
        )}

        {/* Collector List */}
        <div
          style={{
            display: "grid",
            gap: "16px",
          }}
        >
          {collectors.map((collector) => (
            <div
              key={collector.id}
              style={{
                background: "#ffffff",
                border: "1px solid #e2e8f0",
                borderRadius: "20px",
                padding: "22px",
                boxShadow:
                  "0 8px 25px rgba(15,23,42,0.05)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "20px",
                  flexWrap: "wrap",
                }}
              >

                {/* Collector Info */}
                <div
                  style={{
                    display: "flex",
                    gap: "15px",
                    alignItems: "flex-start",
                  }}
                >
                  <div
                    style={{
                      width: "54px",
                      height: "54px",
                      flexShrink: 0,
                      borderRadius: "15px",
                      background: "#ecfccb",
                      color: "#4d7c0f",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Recycle size={26} />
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
                      <span
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "4px",
                          color: "#475569",
                        }}
                      >
                        <MapPin size={14} />
                        {collector.distance}
                      </span>

                      <span
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "4px",
                          color: "#475569",
                        }}
                      >
                        <Star
                          size={14}
                          fill="currentColor"
                        />
                        {collector.rating}
                      </span>

                      <span
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "4px",
                          color: "#16a34a",
                          fontWeight: "600",
                        }}
                      >
                        <Clock size={14} />
                        {collector.time}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Buttons */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "9px",
                    minWidth: "190px",
                  }}
                >
                  <button
                    className="pickup-btn"
                    onClick={() =>
                      selectCollector(collector)
                    }
                    style={{
                      justifyContent: "center",
                    }}
                  >
                    <CalendarDays size={18} />
                    Schedule Pickup
                  </button>

                  <button
                    onClick={() =>
                      alert(
                        `Contact: ${collector.phone}`
                      )
                    }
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
                      fontWeight: "600",
                    }}
                  >
                    <Phone size={16} />
                    Contact
                  </button>
                </div>
              </div>

              {/* Verified */}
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

        {/* Smart Matching */}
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
          <Navigation
            size={22}
            color="#bef264"
          />

          <div>
            <strong>Smart Pickup Matching</strong>

            <div
              style={{
                marginTop: "4px",
                color: "#94a3b8",
                fontSize: "13px",
              }}
            >
              Collectors are matched using distance,
              availability and e-waste category.
            </div>
          </div>
        </div>

        {/* =====================================
            SCHEDULE PICKUP PANEL
           ===================================== */}
{showSchedule && selectedCollector && (
  <div
    style={{
      position: "fixed",
      inset: 0,
      background: "rgba(15, 23, 42, 0.62)",
      backdropFilter: "blur(5px)",
      WebkitBackdropFilter: "blur(5px)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "20px",
      zIndex: 9999,
      overflowY: "auto",
    }}
  >
    <div
      style={{
        width: "100%",
        maxWidth: "540px",
        maxHeight: "calc(100vh - 40px)",
        overflowY: "auto",
        background: "#ffffff",
        borderRadius: "26px",
        padding: "30px",
        boxSizing: "border-box",
        boxShadow:
          "0 30px 90px rgba(15, 23, 42, 0.30)",
      }}
    >
      {/* =========================
          MODAL HEADER
         ========================= */}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: "15px",
          marginBottom: "24px",
        }}
      >
        <div>
          <div
            style={{
              display: "inline-block",
              padding: "6px 10px",
              borderRadius: "20px",
              background: "#f0fdf4",
              color: "#15803d",
              fontSize: "10px",
              fontWeight: "800",
              letterSpacing: "1px",
            }}
          >
            PICKUP SCHEDULING
          </div>

          <h2
            style={{
              margin: "12px 0 5px",
              color: "#0f172a",
              fontSize: "25px",
              fontWeight: "800",
              letterSpacing: "-0.5px",
            }}
          >
            Schedule Your Pickup
          </h2>

          <p
            style={{
              margin: 0,
              color: "#64748b",
              fontSize: "13px",
            }}
          >
            Choose a convenient date and time
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowSchedule(false)}
          style={{
            width: "38px",
            height: "38px",
            flexShrink: 0,
            borderRadius: "11px",
            border: "1px solid #e2e8f0",
            background: "#ffffff",
            color: "#64748b",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <X size={19} />
        </button>
      </div>

      {/* =========================
          SELECTED COLLECTOR
         ========================= */}

      <div
        style={{
          background:
            "linear-gradient(135deg, #f7fee7, #f0fdf4)",
          border: "1px solid #d9f99d",
          borderRadius: "16px",
          padding: "15px",
          display: "flex",
          alignItems: "center",
          gap: "13px",
          marginBottom: "25px",
        }}
      >
        <div
          style={{
            width: "48px",
            height: "48px",
            flexShrink: 0,
            borderRadius: "14px",
            background: "#ecfccb",
            color: "#4d7c0f",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Recycle size={23} />
        </div>

        <div>
          <div
            style={{
              color: "#0f172a",
              fontSize: "15px",
              fontWeight: "800",
            }}
          >
            {selectedCollector.name}
          </div>

          <div
            style={{
              color: "#64748b",
              fontSize: "12px",
              marginTop: "4px",
            }}
          >
            {selectedCollector.distance} away • ⭐{" "}
            {selectedCollector.rating}
          </div>

          <div
            style={{
              color: "#15803d",
              fontSize: "11px",
              fontWeight: "700",
              marginTop: "3px",
            }}
          >
            ✓ Verified Collector
          </div>
        </div>
      </div>

      {/* =========================
          PICKUP DATE
         ========================= */}

      <div style={{ marginBottom: "24px" }}>
        <label
          style={{
            display: "block",
            marginBottom: "9px",
            color: "#1e293b",
            fontSize: "13px",
            fontWeight: "800",
          }}
        >
          Pickup Date
        </label>

        <input
          type="date"
          value={pickupDate}
          onChange={(e) => {
            setPickupDate(e.target.value);
            setPickupTime("");
          }}
          min={
            new Date()
              .toISOString()
              .split("T")[0]
          }
          style={{
            width: "100%",
            height: "52px",
            boxSizing: "border-box",
            padding: "0 15px",
            border: "1px solid #cbd5e1",
            borderRadius: "13px",
            background: "#f8fafc",
            color: "#0f172a",
            fontSize: "14px",
            fontFamily: "inherit",
            fontWeight: "600",
            outline: "none",
            cursor: "pointer",
            colorScheme: "light",
          }}
        />

        <div
          style={{
            marginTop: "7px",
            color: "#94a3b8",
            fontSize: "11px",
          }}
        >
          Select today or any future date for pickup.
        </div>
      </div>

      {/* =========================
          PICKUP TIME
         ========================= */}

      <div style={{ marginBottom: "25px" }}>
        <label
          style={{
            display: "block",
            marginBottom: "11px",
            color: "#1e293b",
            fontSize: "13px",
            fontWeight: "800",
          }}
        >
          Pickup Time
        </label>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(2, minmax(0, 1fr))",
            gap: "10px",
          }}
        >
          {[
            "09:00 AM - 11:00 AM",
            "11:00 AM - 01:00 PM",
            "02:00 PM - 04:00 PM",
            "04:00 PM - 06:00 PM",
            "06:00 PM - 08:00 PM",
          ].map((timeSlot) => {
            const isSelected =
              pickupTime === timeSlot;

            return (
              <button
                key={timeSlot}
                type="button"
                disabled={!pickupDate}
                onClick={() =>
                  setPickupTime(timeSlot)
                }
                style={{
                  minHeight: "55px",
                  padding: "10px 12px",
                  borderRadius: "12px",
                  border: isSelected
                    ? "2px solid #22c55e"
                    : "1px solid #dbe3ea",
                  background: isSelected
                    ? "#f0fdf4"
                    : !pickupDate
                    ? "#f8fafc"
                    : "#ffffff",
                  color: isSelected
                    ? "#15803d"
                    : !pickupDate
                    ? "#94a3b8"
                    : "#334155",
                  cursor: !pickupDate
                    ? "not-allowed"
                    : "pointer",
                  fontFamily: "inherit",
                  fontSize: "12px",
                  fontWeight: "700",
                  textAlign: "center",
                  transition: "0.2s ease",
                  boxShadow: isSelected
                    ? "0 5px 15px rgba(34,197,94,0.12)"
                    : "none",
                }}
              >
                {timeSlot}

                {isSelected && (
                  <span
                    style={{
                      display: "block",
                      marginTop: "4px",
                      fontSize: "10px",
                      color: "#16a34a",
                    }}
                  >
                    ✓ Selected
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {!pickupDate && (
          <div
            style={{
              marginTop: "9px",
              padding: "9px 11px",
              borderRadius: "9px",
              background: "#fffbeb",
              color: "#92400e",
              fontSize: "11px",
              border: "1px solid #fde68a",
            }}
          >
            Please select a pickup date first.
          </div>
        )}
      </div>

      {/* =========================
          SELECTED SUMMARY
         ========================= */}

      {pickupDate && pickupTime && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            padding: "12px 14px",
            marginBottom: "18px",
            borderRadius: "12px",
            background: "#f0fdf4",
            border: "1px solid #bbf7d0",
          }}
        >
          <CheckCircle2
            size={19}
            color="#16a34a"
          />

          <div
            style={{
              color: "#166534",
              fontSize: "12px",
              lineHeight: "1.5",
            }}
          >
            <strong>Pickup slot selected</strong>
            <br />
            {pickupDate} • {pickupTime}
          </div>
        </div>
      )}

      {/* =========================
          CONFIRM BUTTON
         ========================= */}

      <button
        type="button"
        className="pickup-btn"
        disabled={!pickupDate || !pickupTime}
        onClick={confirmPickup}
        style={{
          width: "100%",
          minHeight: "53px",
          justifyContent: "center",
          padding: "14px 18px",
          opacity:
            !pickupDate || !pickupTime
              ? 0.55
              : 1,
          cursor:
            !pickupDate || !pickupTime
              ? "not-allowed"
              : "pointer",
          boxShadow:
            pickupDate && pickupTime
              ? "0 10px 25px rgba(22,163,74,0.20)"
              : "none",
        }}
      >
        <CheckCircle2 size={19} />
        Confirm Pickup
        <ArrowRight size={18} />
      </button>

      <div
        style={{
          textAlign: "center",
          marginTop: "13px",
          color: "#94a3b8",
          fontSize: "10px",
        }}
      >
        ✓ Your pickup details are securely saved.
      </div>
    </div>
  </div>
)}
    

        {/* =====================================
            BOOKING CONFIRMED
           ===================================== */}

        {bookingConfirmed && (
          <div
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(15,23,42,0.55)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "20px",
              zIndex: 10000,
            }}
          >
            <div
              style={{
                width: "100%",
                maxWidth: "480px",
                background: "#ffffff",
                borderRadius: "24px",
                padding: "35px",
                textAlign: "center",
                boxShadow:
                  "0 25px 70px rgba(0,0,0,0.25)",
              }}
            >
              <div
                style={{
                  width: "75px",
                  height: "75px",
                  borderRadius: "50%",
                  background: "#dcfce7",
                  color: "#16a34a",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 20px",
                }}
              >
                <CheckCircle2 size={40} />
              </div>

              <h2
                style={{
                  margin: 0,
                  color: "#14532d",
                  fontSize: "25px",
                }}
              >
                Pickup Scheduled!
              </h2>

              <p
                style={{
                  color: "#64748b",
                  lineHeight: "1.6",
                  margin: "12px 0 20px",
                }}
              >
                Your e-waste pickup request has been
                successfully created.
              </p>

              <div
                style={{
                  background: "#f8fafc",
                  borderRadius: "15px",
                  padding: "16px",
                  textAlign: "left",
                  marginBottom: "20px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "10px",
                  }}
                >
                  <span style={{ color: "#64748b" }}>
                    Collector
                  </span>

                  <strong>
                    {selectedCollector.name}
                  </strong>
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "10px",
                  }}
                >
                  <span style={{ color: "#64748b" }}>
                    Date
                  </span>

                  <strong>{pickupDate}</strong>
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <span style={{ color: "#64748b" }}>
                    Time
                  </span>

                  <strong>{pickupTime}</strong>
                </div>
              </div>

              <div
                style={{
                  background: "#fffbeb",
                  border: "1px solid #fde68a",
                  borderRadius: "12px",
                  padding: "12px",
                  color: "#92400e",
                  fontSize: "13px",
                  marginBottom: "20px",
                }}
              >
                <strong>Pickup OTP:</strong> 4827
                <br />
                Share this OTP with the collector when
                your e-waste is picked up.
              </div>

              <button
                className="pickup-btn"
                onClick={() => {
                  setBookingConfirmed(false);
                  setShowSchedule(false);
                }}
                style={{
                  width: "100%",
                  justifyContent: "center",
                }}
              >
                Done
                <CheckCircle2 size={18} />
              </button>
            </div>
          </div>
        )}

      </div>
    );
  }

  // =========================================
  // MAIN SCANNER SCREEN
  // =========================================

  return (
    <div className="scanner-page">

      {/* Header */}
      <div className="scanner-header">
        <div>
          <div className="scanner-label">
            <Sparkles size={16} />
            AI-POWERED ANALYSIS
          </div>

          <h1>Scan Your E-Waste</h1>

          <p>
            Upload a photo of your electronic device and let our
            AI identify its condition, value and best next step.
          </p>
        </div>

        <div className="ai-status">
          <span className="status-dot"></span>
          AI Engine Online
        </div>
      </div>

      {/* =====================================
          UPLOAD
         ===================================== */}

      {!image && (
        <div className="upload-card">

          <div className="upload-icon">
            <Camera size={42} />
          </div>

          <h2>Upload Your E-Waste</h2>

          <p>
            Take a clear photo or upload an existing image of
            your electronic item.
          </p>

          <div className="upload-buttons">

            <label className="upload-btn primary-btn">
              <Upload size={20} />
              Upload Image

              <input
                type="file"
                accept="image/*"
                onChange={handleImage}
                hidden
              />
            </label>

            <label className="upload-btn secondary-btn">
              <Camera size={20} />
              Choose Photo

              <input
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handleImage}
                hidden
              />
            </label>

          </div>

          <div className="supported">
            Supported: JPG, PNG, WEBP • Max 10 MB
          </div>

        </div>
      )}

      {/* =====================================
          PREVIEW
         ===================================== */}

      {image && !result && (
        <div className="preview-card">

          <div className="preview-top">
            <h2>Device Preview</h2>

            <button
              onClick={resetScanner}
              className="reset-btn"
            >
              <RotateCcw size={17} />
              Change Image
            </button>
          </div>

          <div className="preview-content">

            <div className="image-container">
              <img
                src={image}
                alt="E-waste preview"
              />
            </div>

            <div className="analysis-panel">

              {!analyzing ? (
                <>
                  <div className="analysis-icon">
                    <Sparkles size={30} />
                  </div>

                  <h2>Ready for AI Analysis</h2>

                  <p>
                    Our AI will analyze the uploaded device and
                    estimate its condition and recovery value.
                  </p>

                  <button
                    className="analyze-btn"
                    onClick={analyzeDevice}
                  >
                    <Sparkles size={20} />
                    Analyze with AI
                    <ArrowRight size={20} />
                  </button>
                </>
              ) : (
                <div className="analyzing">

                  <div className="ai-loader">
                    <Sparkles size={34} />
                  </div>

                  <h2>AI is analyzing...</h2>

                  <p>
                    Identifying device, condition and estimated
                    value
                  </p>

                  <div className="progress-bar">
                    <div className="progress-fill"></div>
                  </div>

                  <div className="analysis-steps">
                    <span>✓ Image processing</span>
                    <span>✓ Device identification</span>
                    <span>◌ Condition analysis</span>
                  </div>

                </div>
              )}

            </div>

          </div>
        </div>
      )}

      {/* =====================================
          AI RESULT
         ===================================== */}

      {result && !showKabadiwala && (
        <div className="result-section">

          <div className="result-banner">

            <div className="success-icon">
              <CheckCircle2 size={25} />
            </div>

            <div>
              <h2>AI Analysis Complete</h2>

              <p>
                Your e-waste has been successfully analyzed.
              </p>
            </div>

            <div className="confidence">
              <ShieldCheck size={18} />
              {result.confidence} Confidence
            </div>

          </div>

          {/* Result Cards */}

          <div className="result-grid">

            <div className="result-card device-card">

              <div className="card-icon">
                <Smartphone size={25} />
              </div>

              <span>IDENTIFIED DEVICE</span>

              <h2>{result.device}</h2>

              <p>{result.category}</p>

            </div>

            <div className="result-card">

              <div className="card-icon green">
                <CheckCircle2 size={25} />
              </div>

              <span>CONDITION</span>

              <h2>{result.condition}</h2>

              <p>
                Suitable for refurbishment
              </p>

            </div>

            <div className="result-card value-card">

              <div className="card-icon yellow">
                <IndianRupee size={25} />
              </div>

              <span>ESTIMATED VALUE</span>

              <h2>{result.value}</h2>

              <p>AI market estimate</p>

            </div>

          </div>

          {/* Decision */}

          <div className="decision-card">

            <div className="decision-left">

              <div className="decision-icon">
                <Wrench size={28} />
              </div>

              <div>
                <span>AI RECOMMENDATION</span>

                <h2>
                  Repair & Refurbish
                </h2>

                <p>
                  Estimated repair cost:{" "}
                  <strong>
                    {result.repairCost}
                  </strong>
                </p>
              </div>

            </div>

            <div className="decision-right">
              <Recycle size={25} />
              <span>
                Give this device a second life
              </span>
            </div>

          </div>

          {/* Next Action */}

          <div className="next-action">

            <div>
              <h2>Ready to continue?</h2>

              <p>
                Find a verified Kabadiwala near you and
                schedule a convenient pickup.
              </p>
            </div>

            <button
              className="pickup-btn"
              onClick={openKabadiwalas}
            >
              Find Nearby Kabadiwala
              <ArrowRight size={20} />
            </button>

          </div>

          <button
            className="scan-again"
            onClick={resetScanner}
          >
            <RotateCcw size={18} />
            Scan Another Item
          </button>

        </div>
      )}

    </div>
  );
}

export default Scanner;