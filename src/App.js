import React, { useState, useEffect } from "react";
import "./App.css";
import CustomerModal from "./CustomerModal";

const STORAGE_KEY = "customers";

export default function App() {
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    lat: "",
    lng: "",
  });
  const [search, setSearch] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // تحميل البيانات
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    setCustomers(data);
  }, []);

  // تحديث localStorage
  const updateCustomers = (data) => {
    setCustomers(data);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  };

  const resetForm = () => {
    setForm({
      name: "",
      phone: "",
      address: "",
      lat: "",
      lng: "",
    });
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // إضافة أو تعديل
  const handleSubmit = () => {
    if (!form.name) return;

    let updated;

    if (editIndex !== null) {
      updated = [...customers];
      updated[editIndex] = form;
      setEditIndex(null);
    } else {
      updated = [...customers, form];
    }

    updateCustomers(updated);
    resetForm();
    setShowModal(false);
  };

  // إضافة جديد
  const handleAddNew = () => {
    resetForm();
    setEditIndex(null);
    setShowModal(true);
  };

  // تعديل
  const handleEdit = (index) => {
    setForm(customers[index]);
    setEditIndex(index);
    setShowModal(true);
  };

  // حذف
  const handleDelete = (index) => {
    const confirmDelete = window.confirm(
      "⚠️ Are you sure you want to delete this customer?",
    );

    if (!confirmDelete) return;

    const updated = customers.filter((_, i) => i !== index);
    updateCustomers(updated);
  };

  // 📍 فتح الاتجاهات من الموقع الحالي إلى العميل
  const openMap = (lat, lng) => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;

        const url = `https://www.google.com/maps/dir/?api=1&origin=${latitude},${longitude}&destination=${lat},${lng}`;

        window.open(url, "_blank");
      },
      () => {
        alert("Failed to get current location");
      },
    );
  };

  const filtered = customers.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="container">
      <div className="header">
        <h2>📋 Customers</h2>

        <button className="addBtn" onClick={handleAddNew}>
          ➕ Add New
        </button>
      </div>

      {/* Search */}
      <input
        placeholder="🔍 Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* List */}
      <ul>
        {filtered.map((c, i) => (
          <li key={i}>
            <div>
              <strong>{c.name}</strong>
              <div className="phoneRow">
                <span>{c.phone}</span>

                <div className="phoneActions">
                  {/* WhatsApp */}
                  <button
                    onClick={() =>
                      window.open(`https://wa.me/${c.phone}`, "_blank")
                    }
                    title="WhatsApp"
                  >
                    🟢
                  </button>

                  {/* Call */}
                  <button
                    onClick={() => (window.location.href = `tel:${c.phone}`)}
                    title="Call"
                  >
                    📞
                  </button>

                  {/* Copy */}
                  <button
                    onClick={() => navigator.clipboard.writeText(c.phone)}
                    title="Copy"
                  >
                    📋
                  </button>
                </div>
              </div>
              {/* <span>{c.phone}</span> */}

              {/* 📍 الضغط على العنوان */}
              <p
                onClick={() => openMap(c.lat, c.lng)}
                style={{
                  cursor: "pointer",
                  color: "#007bff",
                  textDecoration: "underline",
                }}
              >
                📍 {c.address}
              </p>
            </div>

            <div className="actions">
              {/* <button onClick={() => openMap(c.lat, c.lng)}>📍</button> */}
              <button onClick={() => handleEdit(i)}>✏️</button>
              <button onClick={() => handleDelete(i)}>🗑️</button>
            </div>
          </li>
        ))}
      </ul>

      {/* Modal */}
      <CustomerModal
        show={showModal}
        form={form}
        onChange={handleChange}
        onSubmit={handleSubmit}
        onClose={() => setShowModal(false)}
        isEdit={editIndex !== null}
        setForm={setForm}
      />
    </div>
  );
}
