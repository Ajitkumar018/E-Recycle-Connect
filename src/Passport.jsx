import "./Passport.css";
import { QRCodeSVG } from "qrcode.react";
import {
  ShieldCheck,
  Smartphone,
  MapPin,
  CalendarDays,
  Recycle,
  Wrench,
  CheckCircle2,
  Truck,
  PackageCheck,
  Leaf,
  ArrowDown,
  Download,
  Printer,
} from "lucide-react";

const getSavedPassport = () => {
  try {
    const saved = localStorage.getItem("ewastePassport");
    return saved ? JSON.parse(saved) : null;
  } catch (error) {
    return null;
  }
};

const savedPassport = getSavedPassport();

const passportId =
  savedPassport?.passportId || "EW-BPL-2026-000145";

const passportData = {
  device:
    savedPassport?.device || "Samsung Galaxy Smartphone",

  category:
    savedPassport?.category || "Mobile Phone",

  condition:
    savedPassport?.condition || "Good",

  estimatedValue:
    savedPassport?.estimatedValue || "₹4,200",

  collectionDate:
    savedPassport?.collectionDate || "24 September 2026",

  collectionTime:
    savedPassport?.pickupTime || "09:15 PM",

  location:
    savedPassport?.location || "Balaghat, Madhya Pradesh",

  collector:
    savedPassport?.collector || "Green Earth Kabadi",

  collectorRating:
    savedPassport?.collectorRating || "4.8",

  repairCost:
    savedPassport?.repairCost || "₹850",

  finalOutcome:
    savedPassport?.finalOutcome || "Refurbished",
};
const timeline = [
  {
    title: "E-Waste Registered",
    date: passportData.collectionDate,
    status: "Completed",
    icon: Smartphone,
    pending: false,
  },
  {
    title: "Pickup Scheduled",
    date: `${passportData.collectionDate} • ${passportData.collectionTime}`,
    status: "Scheduled",
    icon: CalendarDays,
    pending: false,
  },
  {
    title: "Pickup Completed",
    date: `${passportData.collectionDate} • ${passportData.collectionTime}`,
    status: "Completed",
    icon: Truck,
    pending: false,
  },
  {
    title: "Inspection & Assessment",
    date: "Awaiting inspection",
    status: "Pending",
    icon: PackageCheck,
    pending: true,
  },
  
    {
  title:
    passportData.finalOutcome === "Refurbished"
      ? "Repair & Refurbishment"
      : "Recycling & Material Recovery",
  date: "Processing pending",
  status: "Pending",
  icon:
    passportData.finalOutcome === "Refurbished"
      ? Wrench
      : Recycle,
  pending: true,
},
  
];
function Passport() {
  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    alert("E-Waste Passport download feature will be connected with backend soon.");
  };

  return (
    <div className="passport-page">

      {/* Header */}
      <div className="passport-header">
        <div>
          <p className="passport-label">Digital Traceability</p>

          <h1>E-Waste Passport</h1>

          <p>
            Complete digital journey of your electronic waste from collection
            to final processing.
          </p>
        </div>

        <div className="passport-actions">
          <button
            className="passport-action-btn"
            onClick={handlePrint}
          >
            <Printer size={16} />
            Print
          </button>

          <button
            className="passport-action-btn"
            onClick={handleDownload}
          >
            <Download size={16} />
            Download
          </button>
        </div>
      </div>

      {/* Main Passport Identity */}
      <div className="passport-main-card">

        <div className="passport-identity">

          <div className="passport-icon">
            <ShieldCheck size={34} />
          </div>

          <div>
            <p className="passport-small-label">
              Verified E-Waste Item
            </p>

            <h2>{passportData.device}</h2>

            <div className="passport-id">
              Passport ID: {passportId}
            </div>

            <div className="verified-badge">
              <CheckCircle2 size={13} />
              Verified & Traceable
            </div>
          </div>

        </div>

        {/* QR Code */}
<div className="qr-section">
  <div className="qr-box">

    <div className="qr-top">
      <ShieldCheck size={15} />
      <span>VERIFIED PASSPORT</span>
    </div>

    <div className="qr-image">
      <QRCodeSVG
        value={`https://kabadiwala-connect.local/passport/${passportId}`}
        size={145}
        level="H"
      />
    </div>

    <p className="qr-scan-text">SCAN TO VERIFY JOURNEY</p>

    <div className="qr-passport-id">
      {passportId}
    </div>

  </div>
</div>
</div>
      {/* Device Information */}
      <section className="passport-section">

        <div className="section-heading">

          <div className="section-heading-icon">
            <Smartphone size={18} />
          </div>

          <h3>Device Information</h3>

        </div>

        <div className="passport-info-grid">

          <div className="passport-info-card">
            <span>Category</span>
            <strong>{passportData.category}</strong>
          </div>

          <div className="passport-info-card">
            <span>Condition</span>
            <strong className="green-text">
              {passportData.condition}
            </strong>
          </div>

          <div className="passport-info-card">
            <span>Estimated Value</span>
            <strong className="value-text">
              {passportData.estimatedValue}
            </strong>
          </div>

          <div className="passport-info-card">
            <span>Repair Cost</span>
            <strong>
              {passportData.repairCost}
            </strong>
          </div>

        </div>

      </section>

      {/* Collection Details */}
      <section className="passport-section">

        <div className="section-heading">

          <div className="section-heading-icon">
            <MapPin size={18} />
          </div>

          <h3>Collection Details</h3>

        </div>

        <div className="collection-grid">

          <div className="collection-item">

            <CalendarDays size={20} />

            <div>
              <span>Collection Date</span>
              <strong>{passportData.collectionDate}</strong>
            </div>

          </div>

          <div className="collection-item">

            <MapPin size={20} />

            <div>
              <span>Collection Location</span>
              <strong>{passportData.location}</strong>
            </div>

          </div>

          <div className="collection-item">

            <ShieldCheck size={20} />

            <div>
              <span>Verified Collector</span>
              <strong>
                {passportData.collector} • {passportData.collectorRating}
              </strong>
            </div>

          </div>

        </div>

      </section>

      {/* Journey Timeline */}
      <section className="passport-section">

        <div className="section-heading">

          <div className="section-heading-icon">
            <ArrowDown size={18} />
          </div>

          <h3>E-Waste Journey</h3>

        </div>

        <div className="timeline">

          {timeline.map((item, index) => {

            const Icon = item.icon;

            return (
              <div
                className={`timeline-item ${
                  item.pending ? "pending" : ""
                }`}
                key={item.title}
              >

                <div className="timeline-icon">
                  <Icon size={18} />
                </div>

                {index !== timeline.length - 1 && (
                  <div className="timeline-line"></div>
                )}

                <div className="timeline-content">

                  <div className="timeline-top">

                    <h4>{item.title}</h4>

                    <span className="timeline-status">
                      {item.status}
                    </span>

                  </div>

                  <p className="timeline-date">
                    {item.date}
                  </p>

                </div>

              </div>
            );
          })}

        </div>

      </section>
{/* Recovery Decision */}
<section className="passport-section">

  <div className="section-heading">
    <div className="section-heading-icon">
      <Recycle size={18} />
    </div>

    <h3>Recovery Decision</h3>
  </div>

  <div className="recovery-card">

    <div className="recovery-main">

      <div className="recovery-icon">
        {passportData.finalOutcome === "Refurbished" ? (
          <Wrench size={23} />
        ) : (
          <Recycle size={23} />
        )}
      </div>

      <div>
        <p>Recommended Path</p>

        <div className="recovery-result">
          {passportData.finalOutcome === "Refurbished"
            ? "Repair & Refurbish"
            : "Recycle & Recover"}
        </div>
      </div>

    </div>

    <p>
      {passportData.finalOutcome === "Refurbished"
        ? "Repair and refurbishment was selected because the device has good recovery potential and can be given a second life."
        : "Recycling was selected because the device is not suitable for refurbishment and its recoverable materials can be processed responsibly."}
    </p>

  </div>

</section>
      {/* Environmental Impact */}
      <section className="passport-section">

        <div className="impact-passport-section">

          <div className="impact-icon">
            <Leaf size={27} />
          </div>

          <div className="impact-content">

            <h3>Environmental Impact</h3>

            <p>
              Refurbishment helps extend device life and reduces
              unnecessary electronic waste.
            </p>

          </div>

          <div className="impact-stats">

            <div>
              <strong>1</strong>
              <span>Device Recovered</span>
            </div>

            <div>
              <strong>₹850</strong>
              <span>Repair Investment</span>
            </div>

            <div>
              <strong>100%</strong>
              <span>Traceability</span>
            </div>

          </div>

        </div>

      </section>

      {/* Footer */}
      <div className="passport-footer-card">

        <CheckCircle2
          size={17}
          className="footer-check"
        />

        This E-Waste Passport provides a transparent digital record
        of the item's recovery journey.

      </div>

    </div>
  );
}

export default Passport;