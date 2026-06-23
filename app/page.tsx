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
  const [notes, setNotes] = useState("");
  const [search, setSearch] = useState("");
  const [cards, setCards] = useState<any[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);

  async function fetchCards() {
    const { data } = await supabase
      .from("preference_cards")
      .select("*")
      .order("created_at", { ascending: false });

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
    setNotes("");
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
        notes,
      },
    ]);

    if (error) {
      alert("Error saving card: " + error.message);
    } else {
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
        notes,
      })
      .eq("id", editingId);

    if (error) {
      alert("Error updating card: " + error.message);
    } else {
      alert("Preference card updated!");
      clearForm();
      setEditingId(null);
      fetchCards();
    }
  }

  async function deleteCard(id: string) {
    const { error } = await supabase
      .from("preference_cards")
      .delete()
      .eq("id", id);

    if (error) {
      alert("Error deleting card: " + error.message);
    } else {
      fetchCards();
    }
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
    setNotes(card.notes || "");
  }

  const filteredCards = cards.filter((card) => {
    const text = `${card.surgeon_name} ${card.procedure_name} ${card.specialty} ${card.positioning} ${card.prep} ${card.sutures} ${card.instruments} ${card.notes}`.toLowerCase();
    return text.includes(search.toLowerCase());
  });

  return (
    <main style={{ padding: "40px" }}>
      <h1>ORCards</h1>
      <p>Surgical Preference Cards Made Simple</p>

      <input placeholder="Surgeon" value={surgeon} onChange={(e) => setSurgeon(e.target.value)} />
      <br /><br />

      <input placeholder="Procedure" value={procedure} onChange={(e) => setProcedure(e.target.value)} />
      <br /><br />

      <input placeholder="Specialty" value={specialty} onChange={(e) => setSpecialty(e.target.value)} />
      <br /><br />

      <input placeholder="Positioning" value={positioning} onChange={(e) => setPositioning(e.target.value)} />
      <br /><br />

      <input placeholder="Prep" value={prep} onChange={(e) => setPrep(e.target.value)} />
      <br /><br />

      <textarea placeholder="Sutures" value={sutures} onChange={(e) => setSutures(e.target.value)} />
      <br /><br />

      <textarea placeholder="Instruments" value={instruments} onChange={(e) => setInstruments(e.target.value)} />
      <br /><br />

      <textarea placeholder="Notes" value={notes} onChange={(e) => setNotes(e.target.value)} />
      <br /><br />

      {editingId ? (
        <button onClick={updateCard}>Save Changes</button>
      ) : (
        <button onClick={saveCard}>Save Preference Card</button>
      )}

      <h2 style={{ marginTop: "40px" }}>Search Preference Cards</h2>

      <input
        placeholder="Search by surgeon, procedure, sutures, instruments..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "8px", width: "300px" }}
      />

      <h2 style={{ marginTop: "30px" }}>Saved Preference Cards</h2>

      {filteredCards.map((card) => (
        <div key={card.id} style={{ border: "1px solid gray", padding: "15px", marginBottom: "15px" }}>
          <h3>{card.procedure_name}</h3>
          <p>Surgeon: {card.surgeon_name}</p>
          <p>Specialty: {card.specialty}</p>
          <p>Positioning: {card.positioning}</p>
          <p>Prep: {card.prep}</p>
          <p>Sutures: {card.sutures}</p>
          <p>Instruments: {card.instruments}</p>
          <p>Notes: {card.notes}</p>

          <button onClick={() => startEditing(card)}>Edit</button>
          <button onClick={() => deleteCard(card.id)} style={{ marginLeft: "10px" }}>
            Delete
          </button>
        </div>
      ))}
    </main>
  );
}