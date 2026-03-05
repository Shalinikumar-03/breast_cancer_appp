import React from "react";

export default function HospitalCard({ hospital }) {
    const a = hospital.availability;

    const statusColor =
        a.icu_beds > 3 && a.emergency_beds > 5
            ? "green"
            : a.icu_beds > 0
            ? "orange"
            : "red";

    return (
        <div style={{
            border: "1px solid #ccc",
            padding: "20px",
            borderRadius: "14px",
            marginBottom: "15px",
            boxShadow: "0px 3px 10px rgba(0,0,0,0.1)",
            background: "white"
        }}>
            <h2>{hospital.name}</h2>
            <p><b>Type:</b> {hospital.type}</p>
            <p><b>Rating:</b> ⭐ {hospital.rating}</p>
            <p><b>Distance:</b> {hospital.distance} km</p>

            <hr />

            <h3>Availability</h3>
            <p><b>ICU Beds:</b> {a.icu_beds}</p>
            <p><b>Emergency Beds:</b> {a.emergency_beds}</p>
            <p><b>Oncologist:</b> {a.oncology_doctor_available ? "Available" : "Not Available"}</p>
            <p><b>OPD:</b> {a.opd_open ? "Open" : "Closed"}</p>

            <span
                style={{
                    display: "inline-block",
                    width: "14px",
                    height: "14px",
                    borderRadius: "50%",
                    backgroundColor: statusColor,
                    marginTop: "10px"
                }}
            ></span>
            <span style={{ marginLeft: "10px" }}>
                {statusColor === "green"
                    ? "Good Availability"
                    : statusColor === "orange"
                    ? "Limited Availability"
                    : "Critical – Very Low Availability"}
            </span>
        </div>
    );
}
