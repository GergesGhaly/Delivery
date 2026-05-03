import React from "react";

export default function CustomerModal({
  show,
  form,
  onChange,
  onSubmit,
  onClose,
  isEdit,
  setForm,
}) {
  if (!show) return null;

  // 📍 جلب موقع العميل
  const getLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;

        setForm((prev) => ({
          ...prev,
          lat: latitude,
          lng: longitude,
        }));
      },
      () => {
        alert("Failed to get location");
      }
    );
  };

  return (
    <div className="modalOverlay">
      <div className="modal">
        <h3>{isEdit ? "Update Customer" : "Add Customer"}</h3>

        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={onChange}
        />

        <input
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={onChange}
        />

        <input
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={onChange}
        />

        {/* 📍 Customer Location */}
        <div className="locationBox">
          <h5>Customer Location</h5>

          <div className="row">
            <input
              name="lat"
              placeholder="Latitude"
              value={form.lat || ""}
              onChange={onChange}
            />

            <input
              name="lng"
              placeholder="Longitude"
              value={form.lng || ""}
              onChange={onChange}
            />

            <button type="button" onClick={getLocation}>
              📍 Current Location
            </button>
          </div>
        </div>

        {/* Actions */}
        <div className="modalActions">
          <button onClick={onSubmit}>
            {isEdit ? "Update" : "Add"}
          </button>

          <button className="cancelBtn" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}