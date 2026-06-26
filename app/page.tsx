"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export default function Home() {
  const [surgeon, setSurgeon] = useState("");
  const [procedure, setProcedure] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [positioning, setPositioning] = useState("");
  const [prep, setPrep] = useState("");
  const [sutures, setSutures] = useState("");
  const [instruments, setInstruments] = useState("");
  const [implants, setImplants] = useState("");
  const [equipment, setEquipment] = useState("");
  const [repContact, setRepContact] = useState("");
  const [antibiotics, setAntibiotics] = useState("");
  const [tourniquet, setTourniquet] = useState("");
  const [notes, setNotes] = useState("");
  const [search, setSearch] = useState("");
  const [cards, setCards] = useState<any[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);

  const procedureOptions: Record<string, string[]> = {
    Ortho: ["Total Knee", "Total Hip", "Shoulder Scope", "ACL Reconstruction", "Carpal Tunnel Release"],
    Spine: ["ACDF", "PLIF", "TLIF", "Laminectomy"],
    General: ["Lap Chole", "Hernia Repair", "Appendectomy"],
    ENT: ["Tonsillectomy", "Septoplasty", "Sinus Surgery"],
    GYN: ["Hysterectomy", "D&C", "C-Section"],
    Podiatry: ["Bunionectomy", "Achilles Repair", "ORIF Ankle"],
  };

  async function fetchCards() {
    const { data } = await supabase
      .from("preference_cards")
      .select("*")
      .order("updated_at", { ascending: false });

    setCards(data || []);
  }

  useEffect(() => {
    fetchCards();
  }, []);

  function clearForm() {
    setSurgeon("");
    setProcedure("");
    setSpecialty("");
    setPositioning("");
    setPrep("");
    setSutures("");
    setInstruments("");
    setImplants("");
    setEquipment("");
    setRepContact("");
    setAntibiotics("");
    setTourniquet("");
    setNotes("");
    setEditingId(null);
  }

  async function saveCard() {
    const { error } = await supabase.from("preference_cards").insert([
      {
        surgeon_name: surgeon,
        procedure_name: procedure,
        specialty,
        positioning,
        prep,
        sutures,
        instruments,
        implants,
        equipment,
        rep_contact: repContact,
        antibiotics,
        tourniquet,
        notes,
        updated_at: new Date().toISOString(),
      },
    ]);

    if (error) alert("Error saving card: " + error.message);
    else {
      alert("Preference card saved!");
      clearForm();
      fetchCards();
    }
  }

  async function updateCard() {
    if (!editingId) return;

    const { error } = await supabase
      .from("preference_cards")
      .update({
        surgeon_name: surgeon,
        procedure_name: procedure,
        specialty,
        positioning,
        prep,
        sutures,
        instruments,
        implants,
        equipment,
        rep_contact: repContact,
        antibiotics,
        tourniquet,
        notes,
        updated_at: new Date().toISOString(),
      })
      .eq("id", editingId);

    if (error) alert("Error updating card: " + error.message);
    else {
      alert("Preference card updated!");
      clearForm();
      fetchCards();
    }
  }

  async function deleteCard(id: string) {
    const { error } = await supabase.from("preference_cards").delete().eq("id", id);
    if (error) alert("Error deleting card: " + error.message);
    else fetchCards();
  }

  function startEditing(card: any) {
    setEditingId(card.id);
    setSurgeon(card.surgeon_name || "");
    setProcedure(card.procedure_name || "");
    setSpecialty(card.specialty || "");
    setPositioning(card.positioning || "");
    setPrep(card.prep || "");
    setSutures(card.sutures || "");
    setInstruments(card.instruments || "");
    setImplants(card.implants || "");
    setEquipment(card.equipment || "");
    setRepContact(card.rep_contact || "");
    setAntibiotics(card.antibiotics || "");
    setTourniquet(card.tourniquet || "");
    setNotes(card.notes || "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function formatDate(dateString: string) {
    if (!dateString) return "Not updated yet";
    return new Date(dateString).toLocaleDateString("en-US", {
      timeZone: "America/New_York",
    });
  }

  const filteredCards = cards.filter((card) => {
    const text = `
      ${card.surgeon_name}
      ${card.procedure_name}
      ${card.specialty}
      ${card.positioning}
      ${card.prep}
      ${card.sutures}
      ${card.instruments}
      ${card.implants}
      ${card.equipment}
      ${card.rep_contact}
      ${card.antibiotics}
      ${card.tourniquet}
      ${card.notes}
    `.toLowerCase();

    return text.includes(search.toLowerCase());
  });

  const inputStyle = {
    width: "100%",
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #334155",
    fontSize: "16px",
    background: "#0f172a",
    color: "white",
  };

  const sectionStyle = {
    background: "#1e293b",
    color: "white",
    padding: "24px",
    borderRadius: "16px",
    marginBottom: "24px",
    border: "1px solid #334155",
  };

  return (
    <main style={{ minHeight: "100vh", background: "#0f172a", padding: "24px" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <header style={{ marginBottom: "24px", color: "white" }}>
          <h1 style={{ fontSize: "46px", marginBottom: "8px" }}>ORCards</h1>
          <p style={{ fontSize: "18px", color: "#cbd5e1" }}>
            Surgical Preference Cards Made Simple
          </p>
        </header>

        <section style={sectionStyle}>
          <h2>{editingId ? "Edit Preference Card" : "New Preference Card"}</h2>

          <input style={inputStyle} placeholder="Surgeon" value={surgeon} onChange={(e) => setSurgeon(e.target.value)} />
          <br /><br />

          <select style={inputStyle} value={specialty} onChange={(e) => { setSpecialty(e.target.value); setProcedure(""); }}>
            <option value="">Select Specialty</option>
            <option value="Ortho">Ortho</option>
            <option value="Spine">Spine</option>
            <option value="General">General</option>
            <option value="ENT">ENT</option>
            <option value="GYN">GYN</option>
            <option value="Podiatry">Podiatry</option>
          </select>
          <br /><br />

          <select style={inputStyle} value={procedure} onChange={(e) => setProcedure(e.target.value)}>
            <option value="">Select Procedure</option>
            {(procedureOptions[specialty] || []).map((procedureName) => (
              <option key={procedureName} value={procedureName}>
                {procedureName}
              </option>
            ))}
            <option value="Other">Other</option>
          </select>
          <br /><br />

          <input style={inputStyle} placeholder="Positioning" value={positioning} onChange={(e) => setPositioning(e.target.value)} />
          <br /><br />

          <input style={inputStyle} placeholder="Prep" value={prep} onChange={(e) => setPrep(e.target.value)} />
          <br /><br />

          <textarea style={inputStyle} placeholder="Sutures" value={sutures} onChange={(e) => setSutures(e.target.value)} />
          <br /><br />

          <textarea style={inputStyle} placeholder="Instruments" value={instruments} onChange={(e) => setInstruments(e.target.value)} />
          <br /><br />

          <textarea style={inputStyle} placeholder="Implants" value={implants} onChange={(e) => setImplants(e.target.value)} />
          <br /><br />

          <textarea style={inputStyle} placeholder="Equipment" value={equipment} onChange={(e) => setEquipment(e.target.value)} />
          <br /><br />

          <input style={inputStyle} placeholder="Rep Contact" value={repContact} onChange={(e) => setRepContact(e.target.value)} />
          <br /><br />

          <input style={inputStyle} placeholder="Antibiotics" value={antibiotics} onChange={(e) => setAntibiotics(e.target.value)} />
          <br /><br />

          <input style={inputStyle} placeholder="Tourniquet" value={tourniquet} onChange={(e) => setTourniquet(e.target.value)} />
          <br /><br />

          <textarea style={inputStyle} placeholder="Notes" value={notes} onChange={(e) => setNotes(e.target.value)} />
          <br /><br />

          <button
            onClick={editingId ? updateCard : saveCard}
            style={{
              padding: "12px 18px",
              borderRadius: "10px",
              border: "none",
              background: "#2563eb",
              color: "white",
              cursor: "pointer",
              fontSize: "16px",
              fontWeight: "bold",
            }}
          >
            {editingId ? "Save Changes" : "Save Preference Card"}
          </button>

          {editingId && (
            <button
              onClick={clearForm}
              style={{
                marginLeft: "10px",
                padding: "12px 18px",
                borderRadius: "10px",
                border: "none",
                background: "#64748b",
                color: "white",
                cursor: "pointer",
              }}
            >
              Cancel
            </button>
          )}
        </section>

        <section style={sectionStyle}>
          <h2>Search Preference Cards</h2>
          <input
            style={inputStyle}
            placeholder="Search by surgeon, procedure, implants, equipment..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </section>

        <section>
          <h2 style={{ color: "white" }}>Saved Preference Cards</h2>

          {filteredCards.map((card) => (
            <div
              key={card.id}
              style={{
                background: "#1e293b",
                color: "white",
                padding: "20px",
                borderRadius: "16px",
                marginBottom: "16px",
                border: "1px solid #334155",
              }}
            >
              <h3 style={{ fontSize: "24px", color: "#93c5fd" }}>{card.procedure_name}</h3>
              <p><strong>Last Updated:</strong> {formatDate(card.updated_at)}</p>
              <p><strong>Surgeon:</strong> {card.surgeon_name}</p>
              <p><strong>Specialty:</strong> {card.specialty}</p>
              <p><strong>Positioning:</strong> {card.positioning}</p>
              <p><strong>Prep:</strong> {card.prep}</p>
              <p><strong>Sutures:</strong> {card.sutures}</p>
              <p><strong>Instruments:</strong> {card.instruments}</p>
              <p><strong>Implants:</strong> {card.implants}</p>
              <p><strong>Equipment:</strong> {card.equipment}</p>
              <p><strong>Rep Contact:</strong> {card.rep_contact}</p>
              <p><strong>Antibiotics:</strong> {card.antibiotics}</p>
              <p><strong>Tourniquet:</strong> {card.tourniquet}</p>
              <p><strong>Notes:</strong> {card.notes}</p>

              <button
                onClick={() => startEditing(card)}
                style={{
                  background: "#f59e0b",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  padding: "8px 14px",
                  cursor: "pointer",
                }}
              >
                Edit
              </button>

              <button
                onClick={() => deleteCard(card.id)}
                style={{
                  marginLeft: "10px",
                  background: "#dc2626",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  padding: "8px 14px",
                  cursor: "pointer",
                }}
              >
                Delete
              </button>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}