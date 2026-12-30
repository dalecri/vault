import { useState, useEffect, useCallback, useRef } from "react";
// ─── Spacing Scale (8px grid) ────────────────────────────────────
const S = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 24, xxxl: 32 };
// ─── Color Palette — Fresh & Calm ────────────────────────────────
const C = {
  // Primary — soft seafoam teal
  pri: "#4EA99B",
  priDark: "#3B8A7E",
  priLight: "#6DBDB1",
  priPale: "#E3F3F0",
  priFaint: "#F2FAF8",
  // Accent — warm apricot
  accent: "#F4845F",
  accentLight: "#FFB199",
  // Backgrounds
  bg: "#F6F8F9",
  bgCard: "#FFFFFF",
  bgInput: "#F0F3F5",
  // Text
  text: "#1A2B3C",
  textSec: "#637381",
  textTer: "#96A3AE",
  // Status
  overdue: "#E06B6B",
  overdueBg: "#FDF1F1",
  warn: "#EBA23A",
  warnBg: "#FFF8ED",
  done: "#4EA99B",
  doneBg: "#E3F3F0",
  // Borders
  border: "#E2E8ED",
  borderLight: "#EEF2F5",
  white: "#FFFFFF",
};
// ─── Shared Styles ───────────────────────────────────────────────
const radius = { sm: 10, md: 14, lg: 18, xl: 22 };
const inputBase = {
  width: "100%",
  padding: `${S.md}px ${S.lg}px`,
  borderRadius: radius.md,
  border: `1.5px solid ${C.border}`,
  fontSize: 15,
  color: C.text,
  background: C.bgInput,
  outline: "none",
  boxSizing: "border-box",
};
const labelBase = {
  display: "block",
  fontSize: 13,
  fontWeight: 600,
  color: C.textSec,
  marginBottom: S.xs,
};
const cardBase = {
  background: C.bgCard,
  borderRadius: radius.lg,
  border: `1.5px solid ${C.border}`,
};
// ─── Data Constants ──────────────────────────────────────────────
const MED_TYPES = [
  { id: "pill", icon: "💊", label: "Pill" },
  { id: "liquid", icon: "💧", label: "Liquid" },
  { id: "topical", icon: "🧴", label: "Topical" },
  { id: "injection", icon: "💉", label: "Injection" },
  { id: "supplement", icon: "🌿", label: "Supplement" },
  { id: "drops", icon: "👁️", label: "Drops" },
];
const FREQUENCIES = [
  { id: "once_daily", label: "Once daily" },
  { id: "twice_daily", label: "Twice daily" },
  { id: "weekly", label: "Weekly" },
  { id: "monthly", label: "Monthly" },
  { id: "as_needed", label: "As needed" },
];
const SNOOZE_OPTIONS = [
  { label: "30 min", minutes: 30 },
  { label: "1 hour", minutes: 60 },
  { label: "3 hours", minutes: 180 },
];
const PET_AVATARS = [
  "🐱",
  "🐶",
  "🐰",
  "🐹",
  "🐦",
  "🐍",
  "🐢",
  "🐠",
  "🦎",
  "🐴",
];
const SPECIES = [
  "Cat",
  "Dog",
  "Rabbit",
  "Hamster",
  "Bird",
  "Snake",
  "Turtle",
  "Fish",
  "Lizard",
  "Horse",
  "Other",
];
const PET_COLORS = [
  "#F2B5B5",
  "#A5CCE8",
  "#D9C4A0",
  "#B1D9A5",
  "#C4ACD9",
  "#F2CDB0",
  "#A5D4D4",
  "#D4D9A5",
];
// Sample pets and medications for the public demo. Replace with your own.
const DEFAULT_PETS = [
  {
    id: "p1",
    name: "Milo",
    species: "Cat",
    breed: "Domestic Shorthair",
    weight: 10,
    weightUnit: "lbs",
    avatar: "🐱",
    color: "#F2B5B5",
    birthday: "2021-05-15",
  },
  {
    id: "p2",
    name: "Luna",
    species: "Cat",
    breed: "Domestic Shorthair",
    weight: 12,
    weightUnit: "lbs",
    avatar: "🐱",
    color: "#A5CCE8",
    birthday: "2022-03-22",
  },
  {
    id: "p3",
    name: "Pepper",
    species: "Cat",
    breed: "Domestic Shorthair",
    weight: 15,
    weightUnit: "lbs",
    avatar: "🐱",
    color: "#D9C4A0",
    birthday: "2020-08-10",
  },
  {
    id: "p4",
    name: "Biscuit",
    species: "Cat",
    breed: "Domestic Longhair",
    weight: 11,
    weightUnit: "lbs",
    avatar: "🐱",
    color: "#B1D9A5",
    birthday: "2023-01-18",
  },
];
const DEFAULT_MEDS = [
  {
    id: "m1",
    petId: "p1",
    name: "Flea Prevention",
    type: "topical",
    dosage: "1 pipette",
    frequency: "monthly",
    times: ["09:00"],
    withFood: false,
    notes: "Apply between shoulder blades",
    supply: 6,
    supplyUnit: "doses",
    startDate: "2024-01-01",
  },
  {
    id: "m2",
    petId: "p2",
    name: "Flea Prevention",
    type: "topical",
    dosage: "1 pipette",
    frequency: "monthly",
    times: ["09:00"],
    withFood: false,
    notes: "Apply between shoulder blades",
    supply: 6,
    supplyUnit: "doses",
    startDate: "2024-01-01",
  },
  {
    id: "m3",
    petId: "p3",
    name: "Lysine Supplement",
    type: "supplement",
    dosage: "500mg",
    frequency: "once_daily",
    times: ["08:00"],
    withFood: true,
    notes: "Mix with wet food",
    supply: 60,
    supplyUnit: "doses",
    startDate: "2024-01-01",
  },
  {
    id: "m4",
    petId: "p4",
    name: "Probiotic",
    type: "supplement",
    dosage: "1 scoop",
    frequency: "once_daily",
    times: ["08:00"],
    withFood: true,
    notes: "Sprinkle on food",
    supply: 30,
    supplyUnit: "doses",
    startDate: "2024-01-01",
  },
  {
    id: "m5",
    petId: "p1",
    name: "Hairball Remedy",
    type: "liquid",
    dosage: "1 tsp",
    frequency: "weekly",
    times: ["18:00"],
    withFood: false,
    notes: "",
    supply: 20,
    supplyUnit: "doses",
    startDate: "2024-01-01",
  },
  {
    id: "m6",
    petId: "p3",
    name: "Joint Supplement",
    type: "supplement",
    dosage: "1 chew",
    frequency: "once_daily",
    times: ["18:00"],
    withFood: true,
    notes: "Give with dinner",
    supply: 30,
    supplyUnit: "doses",
    startDate: "2024-06-01",
  },
];
// ─── Helpers ─────────────────────────────────────────────────────
const uid = () => Math.random().toString(36).slice(2, 10);
const todayStr = () => new Date().toISOString().split("T")[0];
const fmtTime = (t) => {
  const [h, m] = t.split(":");
  const hr = parseInt(h);
  return `${hr > 12 ? hr - 12 : hr || 12}:${m} ${hr >= 12 ? "PM" : "AM"}`;
};
const getAge = (b) => {
  if (!b) return "";
  const d = new Date(b);
  const n = new Date();
  const y = n.getFullYear() - d.getFullYear();
  const m = n.getMonth() - d.getMonth();
  return y > 0 ? `${y}y${m > 0 ? ` ${m}m` : ""}` : `${m}m`;
};
const medIcon = (type) => MED_TYPES.find((t) => t.id === type)?.icon || "💊";
const freqLabel = (id) => FREQUENCIES.find((f) => f.id === id)?.label || id;
function buildTasks(meds, completed) {
  const today = todayStr();
  const now = new Date();
  const tasks = [];
  meds.forEach((med) => {
    (med.times || []).forEach((time) => {
      const taskId = `${med.id}-${today}-${time}`;
      const isDone = completed.some((t) => t.taskId === taskId);
      const [h, m] = time.split(":");
      const due = new Date();
      due.setHours(parseInt(h), parseInt(m), 0, 0);
      const diff = (now - due) / 60000;
      let status = "upcoming";
      if (isDone) status = "completed";
      else if (diff > 60) status = "overdue";
      else if (diff > -240 && diff <= 60) status = "due_soon";
      tasks.push({
        taskId,
        medId: med.id,
        petId: med.petId,
        medName: med.name,
        medType: med.type,
        dosage: med.dosage,
        time,
        due,
        status,
        withFood: med.withFood,
        notes: med.notes,
        completedAt: completed.find((t) => t.taskId === taskId)?.completedAt,
      });
    });
  });
  return tasks.sort((a, b) => {
    const o = { overdue: 0, due_soon: 1, upcoming: 2, completed: 3 };
    return o[a.status] - o[b.status] || a.due - b.due;
  });
}
// ─── Storage Hook ────────────────────────────────────────────────
function useStore(key, fallback) {
  const [val, setVal] = useState(fallback);
  const [ok, setOk] = useState(false);
  useEffect(() => {
    (async () => {
      try {
        const r = await window.storage.get(key);
        if (r?.value) setVal(JSON.parse(r.value));
      } catch {}
      setOk(true);
    })();
  }, [key]);
  const save = useCallback(
    async (nv) => {
      const v = typeof nv === "function" ? nv(val) : nv;
      setVal(v);
      try {
        await window.storage.set(key, JSON.stringify(v));
      } catch {}
    },
    [key, val],
  );
  return [val, save, ok];
}
// ─── Swipeable Task Card ─────────────────────────────────────────
function TaskCard({ task, pet, onComplete, onSnooze, onSkip }) {
  const [sx, setSx] = useState(0);
  const [modal, setModal] = useState(false);
  const sx0 = useRef(0);
  const drag = useRef(false);
  const go = (x) => {
    sx0.current = x;
    drag.current = true;
  };
  const mv = (x) => {
    if (!drag.current || task.status === "completed") return;
    setSx(Math.max(-120, Math.min(120, x - sx0.current)));
  };
  const up = () => {
    drag.current = false;
    if (sx > 80) onComplete(task.taskId);
    else if (sx < -80) setModal(true);
    setSx(0);
  };
  const sc =
    task.status === "overdue"
      ? C.overdue
      : task.status === "due_soon"
        ? C.warn
        : task.status === "completed"
          ? C.done
          : C.pri;
  const sb =
    task.status === "overdue"
      ? C.overdueBg
      : task.status === "due_soon"
        ? C.warnBg
        : task.status === "completed"
          ? C.doneBg
          : C.bgCard;
  return (
    <>
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          borderRadius: radius.lg,
          marginBottom: S.md,
          background: sb,
          border: `1.5px solid ${
            task.status === "completed" ? C.doneBg : C.border
          }`,
          opacity: task.status === "completed" ? 0.65 : 1,
          transition: "opacity 0.2s",
        }}
      >
        {task.status !== "completed" && (
          <>
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                bottom: 0,
                width: 120,
                background: C.pri,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: `${radius.lg}px 0 0 ${radius.lg}px`,
                color: "#fff",
                fontWeight: 600,
                fontSize: 14,
              }}
            >
              ✓ Done
            </div>
            <div
              style={{
                position: "absolute",
                right: 0,
                top: 0,
                bottom: 0,
                width: 120,
                background: C.warn,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: `0 ${radius.lg}px ${radius.lg}px 0`,
                color: "#fff",
                fontWeight: 600,
                fontSize: 14,
              }}
            >
              ⏰ Snooze
            </div>
          </>
        )}
        <div
          onMouseDown={(e) => go(e.clientX)}
          onMouseMove={(e) => mv(e.clientX)}
          onMouseUp={up}
          onMouseLeave={() => {
            drag.current = false;
            setSx(0);
          }}
          onTouchStart={(e) => go(e.touches[0].clientX)}
          onTouchMove={(e) => mv(e.touches[0].clientX)}
          onTouchEnd={up}
          style={{
            transform: `translateX(${sx}px)`,
            transition: drag.current ? "none" : "transform 0.3s ease",
            background: sb,
            padding: S.lg,
            display: "flex",
            alignItems: "center",
            gap: S.md,
            cursor: task.status !== "completed" ? "grab" : "default",
            userSelect: "none",
            borderRadius: radius.lg,
            position: "relative",
            zIndex: 1,
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: radius.md,
              background: pet?.color || C.priPale,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
              flexShrink: 0,
            }}
          >
            {pet?.avatar || "🐾"}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: S.sm,
                marginBottom: S.xs,
              }}
            >
              <span style={{ fontSize: 15, fontWeight: 600, color: C.text }}>
                {task.medName}
              </span>
              <span style={{ fontSize: 12, color: C.textSec }}>
                for {pet?.name}
              </span>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: S.sm,
                fontSize: 13,
                color: C.textSec,
                flexWrap: "wrap",
              }}
            >
              <span>
                {medIcon(task.medType)} {task.dosage}
              </span>
              {task.withFood && (
                <span
                  style={{
                    background: C.priPale,
                    padding: `2px ${S.sm}px`,
                    borderRadius: 6,
                    fontSize: 11,
                    color: C.priDark,
                  }}
                >
                  🍽 with food
                </span>
              )}
            </div>
          </div>
          <div style={{ textAlign: "right", flexShrink: 0 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: sc }}>
              {fmtTime(task.time)}
            </div>
            {task.status === "overdue" && (
              <div
                style={{
                  fontSize: 11,
                  color: C.overdue,
                  fontWeight: 600,
                  marginTop: 2,
                }}
              >
                OVERDUE
              </div>
            )}
            {task.status === "completed" && (
              <div style={{ fontSize: 18, marginTop: 2 }}>✅</div>
            )}
          </div>
        </div>
      </div>
      {modal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.35)",
            zIndex: 999,
            display: "flex",
            alignItems: "end",
            justifyContent: "center",
            padding: S.xl,
          }}
          onClick={() => setModal(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              ...cardBase,
              padding: S.xxl,
              width: "100%",
              maxWidth: 400,
              borderRadius: radius.xl,
            }}
          >
            <h3
              style={{ margin: `0 0 ${S.xs}px`, color: C.text, fontSize: 18 }}
            >
              Snooze Reminder
            </h3>
            <p
              style={{
                margin: `0 0 ${S.xl}px`,
                color: C.textSec,
                fontSize: 14,
              }}
            >
              {task.medName} for {pet?.name}
            </p>
            <div style={{ display: "flex", gap: S.md }}>
              {SNOOZE_OPTIONS.map((o) => (
                <button
                  key={o.minutes}
                  onClick={() => {
                    onSnooze(task.taskId, o.minutes);
                    setModal(false);
                  }}
                  style={{
                    flex: 1,
                    padding: S.md,
                    borderRadius: radius.md,
                    border: `1.5px solid ${C.border}`,
                    background: C.bgInput,
                    fontSize: 14,
                    fontWeight: 600,
                    color: C.text,
                    cursor: "pointer",
                  }}
                >
                  {o.label}
                </button>
              ))}
            </div>
            <button
              onClick={() => {
                onSkip(task.taskId);
                setModal(false);
              }}
              style={{
                width: "100%",
                marginTop: S.md,
                padding: S.md,
                borderRadius: radius.md,
                border: "none",
                background: "transparent",
                fontSize: 14,
                color: C.overdue,
                cursor: "pointer",
                fontWeight: 500,
              }}
            >
              Skip this dose
            </button>
          </div>
        </div>
      )}
    </>
  );
}
// ─── Section Header ──────────────────────────────────────────────
function SectionDot({ color, label, count }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: S.sm,
        marginBottom: S.md,
      }}
    >
      <div
        style={{ width: 8, height: 8, borderRadius: 4, background: color }}
      />
      <span style={{ fontSize: 14, fontWeight: 600, color }}>
        {label} ({count})
      </span>
    </div>
  );
}
// ─── Add Pet Modal ───────────────────────────────────────────────
function AddPetModal({ onClose, onSave }) {
  const [f, setF] = useState({
    name: "",
    species: "Cat",
    breed: "",
    weight: "",
    weightUnit: "lbs",
    avatar: "🐱",
    color: PET_COLORS[0],
    birthday: "",
  });
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.35)",
        zIndex: 999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: S.xl,
      }}
    >
      <div
        style={{
          ...cardBase,
          padding: S.xxxl,
          width: "100%",
          maxWidth: 420,
          maxHeight: "85vh",
          overflowY: "auto",
          borderRadius: radius.xl,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: S.xxl,
          }}
        >
          <h2 style={{ margin: 0, fontSize: 22, color: C.text }}>
            Add New Pet
          </h2>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              fontSize: 22,
              cursor: "pointer",
              color: C.textSec,
            }}
          >
            ✕
          </button>
        </div>
        <div style={{ textAlign: "center", marginBottom: S.xxl }}>
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: radius.xl,
              background: f.color,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 40,
            }}
          >
            {f.avatar}
          </div>
          <div
            style={{
              display: "flex",
              gap: S.sm,
              justifyContent: "center",
              marginTop: S.md,
              flexWrap: "wrap",
            }}
          >
            {PET_AVATARS.map((a) => (
              <button
                key={a}
                onClick={() => setF({ ...f, avatar: a })}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: S.md,
                  border:
                    f.avatar === a
                      ? `2px solid ${C.pri}`
                      : `1.5px solid ${C.border}`,
                  background: f.avatar === a ? C.priPale : C.bgInput,
                  fontSize: 18,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {a}
              </button>
            ))}
          </div>
          <div
            style={{
              display: "flex",
              gap: S.sm,
              justifyContent: "center",
              marginTop: S.sm,
            }}
          >
            {PET_COLORS.map((c) => (
              <button
                key={c}
                onClick={() => setF({ ...f, color: c })}
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: S.sm,
                  background: c,
                  border:
                    f.color === c
                      ? `2.5px solid ${C.text}`
                      : "2.5px solid transparent",
                  cursor: "pointer",
                }}
              />
            ))}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: S.lg }}>
          <div>
            <label style={labelBase}>Name</label>
            <input
              value={f.name}
              onChange={(e) => setF({ ...f, name: e.target.value })}
              placeholder="Pet's name"
              style={inputBase}
            />
          </div>
          <div>
            <label style={labelBase}>Species</label>
            <select
              value={f.species}
              onChange={(e) => setF({ ...f, species: e.target.value })}
              style={inputBase}
            >
              {SPECIES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
          <div>
            <label style={labelBase}>Breed</label>
            <input
              value={f.breed}
              onChange={(e) => setF({ ...f, breed: e.target.value })}
              placeholder="Breed (optional)"
              style={inputBase}
            />
          </div>
          <div style={{ display: "flex", gap: S.md }}>
            <div style={{ flex: 1 }}>
              <label style={labelBase}>Weight</label>
              <input
                type="number"
                value={f.weight}
                onChange={(e) => setF({ ...f, weight: e.target.value })}
                placeholder="0"
                style={inputBase}
              />
            </div>
            <div style={{ width: 90 }}>
              <label style={labelBase}>Unit</label>
              <select
                value={f.weightUnit}
                onChange={(e) => setF({ ...f, weightUnit: e.target.value })}
                style={inputBase}
              >
                <option value="lbs">lbs</option>
                <option value="kg">kg</option>
              </select>
            </div>
          </div>
          <div>
            <label style={labelBase}>Birthday</label>
            <input
              type="date"
              value={f.birthday}
              onChange={(e) => setF({ ...f, birthday: e.target.value })}
              style={inputBase}
            />
          </div>
        </div>
        <button
          onClick={() => {
            if (!f.name.trim()) return;
            onSave({ ...f, id: uid(), weight: parseFloat(f.weight) || 0 });
          }}
          style={{
            width: "100%",
            padding: S.lg,
            borderRadius: radius.md,
            border: "none",
            background: f.name.trim() ? C.pri : C.border,
            color: C.white,
            fontSize: 16,
            fontWeight: 600,
            cursor: f.name.trim() ? "pointer" : "not-allowed",
            marginTop: S.xxl,
          }}
        >
          Add {f.name || "Pet"}
        </button>
      </div>
    </div>
  );
}
// ─── Add Medication Modal ────────────────────────────────────────
function AddMedModal({ pets, onClose, onSave, preselectedPetId }) {
  const [f, setF] = useState({
    petId: preselectedPetId || pets[0]?.id || "",
    name: "",
    type: "pill",
    dosage: "",
    frequency: "once_daily",
    times: ["08:00"],
    withFood: false,
    notes: "",
    supply: "",
    supplyUnit: "doses",
  });
  const addTime = () => setF({ ...f, times: [...f.times, "12:00"] });
  const rmTime = (i) =>
    setF({ ...f, times: f.times.filter((_, j) => j !== i) });
  const setTime = (i, v) => {
    const t = [...f.times];
    t[i] = v;
    setF({ ...f, times: t });
  };
  const valid = f.name.trim() && f.dosage.trim() && f.petId;
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.35)",
        zIndex: 999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: S.xl,
      }}
    >
      <div
        style={{
          ...cardBase,
          padding: S.xxxl,
          width: "100%",
          maxWidth: 420,
          maxHeight: "85vh",
          overflowY: "auto",
          borderRadius: radius.xl,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: S.xxl,
          }}
        >
          <h2 style={{ margin: 0, fontSize: 22, color: C.text }}>
            Add Medication
          </h2>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              fontSize: 22,
              cursor: "pointer",
              color: C.textSec,
            }}
          >
            ✕
          </button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: S.lg }}>
          <div>
            <label style={labelBase}>Pet</label>
            <select
              value={f.petId}
              onChange={(e) => setF({ ...f, petId: e.target.value })}
              style={inputBase}
            >
              {pets.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.avatar} {p.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label style={labelBase}>Medication Type</label>
            <div style={{ display: "flex", gap: S.sm, flexWrap: "wrap" }}>
              {MED_TYPES.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setF({ ...f, type: t.id })}
                  style={{
                    padding: `${S.sm}px ${S.md}px`,
                    borderRadius: radius.sm,
                    border:
                      f.type === t.id
                        ? `2px solid ${C.pri}`
                        : `1.5px solid ${C.border}`,
                    background: f.type === t.id ? C.priPale : C.bgInput,
                    fontSize: 13,
                    cursor: "pointer",
                    color: C.text,
                    fontWeight: f.type === t.id ? 600 : 400,
                  }}
                >
                  {t.icon}
                  {t.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label style={labelBase}>Medication Name</label>
            <input
              value={f.name}
              onChange={(e) => setF({ ...f, name: e.target.value })}
              placeholder="e.g., Metrogel, Probiotic"
              style={inputBase}
            />
          </div>
          <div>
            <label style={labelBase}>Dosage</label>
            <input
              value={f.dosage}
              onChange={(e) => setF({ ...f, dosage: e.target.value })}
              placeholder="e.g., 1 tablet, 5ml"
              style={inputBase}
            />
          </div>
          <div>
            <label style={labelBase}>Frequency</label>
            <select
              value={f.frequency}
              onChange={(e) =>
                setF({
                  ...f,
                  frequency: e.target.value,
                  times:
                    e.target.value === "twice_daily"
                      ? ["08:00", "20:00"]
                      : ["08:00"],
                })
              }
              style={inputBase}
            >
              {FREQUENCIES.map((fr) => (
                <option key={fr.id} value={fr.id}>
                  {fr.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label style={labelBase}>Time(s)</label>
            <div
              style={{ display: "flex", flexDirection: "column", gap: S.sm }}
            >
              {f.times.map((t, i) => (
                <div
                  key={i}
                  style={{ display: "flex", gap: S.sm, alignItems: "center" }}
                >
                  <input
                    type="time"
                    value={t}
                    onChange={(e) => setTime(i, e.target.value)}
                    style={{ ...inputBase, flex: 1 }}
                  />
                  {f.times.length > 1 && (
                    <button
                      onClick={() => rmTime(i)}
                      style={{
                        background: C.overdueBg,
                        border: "none",
                        borderRadius: radius.sm,
                        width: 38,
                        height: 38,
                        cursor: "pointer",
                        color: C.overdue,
                        fontSize: 16,
                        flexShrink: 0,
                      }}
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}
              <button
                onClick={addTime}
                style={{
                  background: "none",
                  border: `1.5px dashed ${C.border}`,
                  borderRadius: radius.sm,
                  padding: `${S.sm}px ${S.lg}px`,
                  fontSize: 13,
                  color: C.pri,
                  cursor: "pointer",
                  width: "100%",
                  fontWeight: 500,
                }}
              >
                + Add another time
              </button>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: S.md }}>
            <button
              onClick={() => setF({ ...f, withFood: !f.withFood })}
              style={{
                width: 46,
                height: 28,
                borderRadius: 14,
                border: "none",
                background: f.withFood ? C.pri : C.border,
                cursor: "pointer",
                position: "relative",
                transition: "background 0.2s",
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: 11,
                  background: C.white,
                  position: "absolute",
                  top: 3,
                  left: f.withFood ? 21 : 3,
                  transition: "left 0.2s",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.15)",
                }}
              />
            </button>
            <span style={{ fontSize: 14, color: C.text }}>
              Give with food 🍽
            </span>
          </div>
          <div>
            <label style={labelBase}>Notes (optional)</label>
            <textarea
              value={f.notes}
              onChange={(e) => setF({ ...f, notes: e.target.value })}
              placeholder="Special instructions..."
              rows={2}
              style={{ ...inputBase, resize: "none", fontFamily: "inherit" }}
            />
          </div>
          <div style={{ display: "flex", gap: S.md }}>
            <div style={{ flex: 1 }}>
              <label style={labelBase}>Supply</label>
              <input
                type="number"
                value={f.supply}
                onChange={(e) => setF({ ...f, supply: e.target.value })}
                placeholder="30"
                style={inputBase}
              />
            </div>
            <div style={{ width: 100 }}>
              <label style={labelBase}>Unit</label>
              <select
                value={f.supplyUnit}
                onChange={(e) => setF({ ...f, supplyUnit: e.target.value })}
                style={inputBase}
              >
                <option value="doses">doses</option>
                <option value="ml">ml</option>
                <option value="tablets">tablets</option>
              </select>
            </div>
          </div>
        </div>
        <button
          onClick={() => {
            if (!valid) return;
            onSave({
              ...f,
              id: uid(),
              supply: parseInt(f.supply) || 0,
              startDate: todayStr(),
            });
          }}
          style={{
            width: "100%",
            padding: S.lg,
            borderRadius: radius.md,
            border: "none",
            background: valid ? C.pri : C.border,
            color: C.white,
            fontSize: 16,
            fontWeight: 600,
            cursor: valid ? "pointer" : "not-allowed",
            marginTop: S.xxl,
          }}
        >
          Add Medication
        </button>
      </div>
    </div>
  );
}
// ─── Pet Profile ─────────────────────────────────────────────────
function PetProfile({
  pet,
  meds,
  completed,
  onBack,
  onAddMed,
  onComplete,
  onDeleteMed,
}) {
  const pm = meds.filter((m) => m.petId === pet.id);
  const tasks = buildTasks(pm, completed);
  const dc = tasks.filter((t) => t.status === "completed").length;
  const adh = tasks.length > 0 ? Math.round((dc / tasks.length) * 100) : 100;
  const active = tasks.filter((t) => t.status !== "completed");
  return (
    <div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: S.md,
          marginBottom: S.xxl,
        }}
      >
        <button
          onClick={onBack}
          style={{
            background: C.priPale,
            border: "none",
            borderRadius: radius.md,
            width: 42,
            height: 42,
            cursor: "pointer",
            fontSize: 18,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: C.priDark,
          }}
        >
          ←
        </button>
        <h2 style={{ margin: 0, fontSize: 22, color: C.text }}>{pet.name}</h2>
      </div>
      <div
        style={{
          ...cardBase,
          padding: S.xxl,
          marginBottom: S.xl,
          textAlign: "center",
        }}
      >
        <div
          style={{
            width: 88,
            height: 88,
            borderRadius: radius.xl + 4,
            background: pet.color,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 44,
            marginBottom: S.md,
          }}
        >
          {pet.avatar}
        </div>
        <h3 style={{ margin: `0 0 ${S.xs}px`, fontSize: 22, color: C.text }}>
          {pet.name}
        </h3>
        <p style={{ margin: `0 0 ${S.lg}px`, fontSize: 14, color: C.textSec }}>
          {pet.breed || pet.species}
          {pet.birthday ? ` • ${getAge(pet.birthday)} old` : ""}
          {pet.weight ? ` • ${pet.weight}${pet.weightUnit}` : ""}
        </p>
        <div style={{ display: "flex", gap: S.md, justifyContent: "center" }}>
          <div
            style={{
              background: C.priPale,
              borderRadius: radius.md,
              padding: `${S.md}px ${S.xl}px`,
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 700, color: C.pri }}>
              {pm.length}
            </div>
            <div style={{ fontSize: 12, color: C.textSec }}>Active Meds</div>
          </div>
          <div
            style={{
              background: adh >= 80 ? C.doneBg : C.warnBg,
              borderRadius: radius.md,
              padding: `${S.md}px ${S.xl}px`,
            }}
          >
            <div
              style={{
                fontSize: 22,
                fontWeight: 700,
                color: adh >= 80 ? C.done : C.warn,
              }}
            >
              {adh}%
            </div>
            <div style={{ fontSize: 12, color: C.textSec }}>Today</div>
          </div>
        </div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: S.lg,
        }}
      >
        <h3 style={{ margin: 0, fontSize: 17, color: C.text }}>Medications</h3>
        <button
          onClick={() => onAddMed(pet.id)}
          style={{
            background: C.pri,
            color: C.white,
            border: "none",
            borderRadius: radius.sm,
            padding: `${S.sm}px ${S.lg}px`,
            fontSize: 13,
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          + Add
        </button>
      </div>
      {pm.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            padding: S.xxxl,
            color: C.textSec,
            fontSize: 14,
          }}
        >
          No medications yet.
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: S.md }}>
          {pm.map((med) => (
            <div key={med.id} style={{ ...cardBase, padding: S.lg }}>
              <div style={{ display: "flex", alignItems: "center", gap: S.md }}>
                <div
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: radius.md,
                    background: C.priPale,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 20,
                    flexShrink: 0,
                  }}
                >
                  {medIcon(med.type)}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: 15, color: C.text }}>
                    {med.name}
                  </div>
                  <div style={{ fontSize: 13, color: C.textSec }}>
                    {med.dosage} •{freqLabel(med.frequency)} •{" "}
                    {med.times.map(fmtTime).join(", ")}
                  </div>
                  {med.notes && (
                    <div
                      style={{
                        fontSize: 12,
                        color: C.textTer,
                        marginTop: S.xs,
                        fontStyle: "italic",
                      }}
                    >
                      {med.notes}
                    </div>
                  )}
                </div>
                <button
                  onClick={() => onDeleteMed(med.id)}
                  style={{
                    background: "none",
                    border: "none",
                    fontSize: 16,
                    cursor: "pointer",
                    color: C.textTer,
                    padding: S.xs,
                  }}
                >
                  🗑
                </button>
              </div>
              {med.supply > 0 && (
                <div
                  style={{
                    marginTop: S.md,
                    background: C.bgInput,
                    borderRadius: S.sm,
                    padding: `${S.sm}px ${S.md}px`,
                    fontSize: 12,
                    color: C.textSec,
                  }}
                >
                  📦 Supply: {med.supply} {med.supplyUnit} remaining
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      {active.length > 0 && (
        <div style={{ marginTop: S.xxl }}>
          <h3 style={{ margin: `0 0 ${S.lg}px`, fontSize: 17, color: C.text }}>
            Today's Tasks
          </h3>
          {active.map((t) => (
            <TaskCard
              key={t.taskId}
              task={t}
              pet={pet}
              onComplete={onComplete}
              onSnooze={() => {}}
              onSkip={() => {}}
            />
          ))}
        </div>
      )}
    </div>
  );
}
// ─── Calendar View ───────────────────────────────────────────────
function CalendarView({ completed, meds, pets }) {
  const [sel, setSel] = useState(todayStr());
  const [vm, setVm] = useState(() => {
    const d = new Date();
    return { y: d.getFullYear(), m: d.getMonth() };
  });
  const dim = new Date(vm.y, vm.m + 1, 0).getDate();
  const fd = new Date(vm.y, vm.m, 1).getDay();
  const mn = new Date(vm.y, vm.m).toLocaleString("default", {
    month: "long",
    year: "numeric",
  });
  const hasAct = (day) => {
    const ds = `${vm.y}-${String(vm.m + 1).padStart(
      2,
      "0",
    )}-${String(day).padStart(2, "0")}`;
    return completed.some((t) => t.taskId.includes(ds));
  };
  const selTasks = completed.filter((t) => t.taskId.includes(sel));
  return (
    <div>
      <div style={{ ...cardBase, padding: S.xl, marginBottom: S.xl }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: S.xl,
          }}
        >
          <button
            onClick={() =>
              setVm((v) =>
                v.m === 0
                  ? { y: v.y - 1, m: 11 }
                  : {
                      ...v,
                      m: v.m - 1,
                    },
              )
            }
            style={{
              background: C.priPale,
              border: "none",
              borderRadius: radius.sm,
              width: 38,
              height: 38,
              cursor: "pointer",
              fontSize: 16,
              color: C.priDark,
            }}
          >
            ‹
          </button>
          <span style={{ fontWeight: 600, fontSize: 16, color: C.text }}>
            {mn}
          </span>
          <button
            onClick={() =>
              setVm((v) =>
                v.m === 11
                  ? { y: v.y + 1, m: 0 }
                  : {
                      ...v,
                      m: v.m + 1,
                    },
              )
            }
            style={{
              background: C.priPale,
              border: "none",
              borderRadius: radius.sm,
              width: 38,
              height: 38,
              cursor: "pointer",
              fontSize: 16,
              color: C.priDark,
            }}
          >
            ›
          </button>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(7, 1fr)",
            gap: S.xs,
            textAlign: "center",
            fontSize: 12,
            color: C.textTer,
            marginBottom: S.sm,
          }}
        >
          {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
            <div key={d} style={{ padding: S.xs, fontWeight: 600 }}>
              {d}
            </div>
          ))}
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(7, 1fr)",
            gap: S.xs,
          }}
        >
          {Array.from({ length: fd }).map((_, i) => (
            <div key={`e${i}`} />
          ))}
          {Array.from({ length: dim }).map((_, i) => {
            const day = i + 1;
            const ds = `${vm.y}-${String(vm.m + 1).padStart(
              2,
              "0",
            )}-${String(day).padStart(2, "0")}`;
            const isT = ds === todayStr(),
              isS = ds === sel,
              ha = hasAct(day);
            return (
              <button
                key={day}
                onClick={() => setSel(ds)}
                style={{
                  width: "100%",
                  aspectRatio: "1",
                  borderRadius: radius.sm,
                  border: "none",
                  background: isS ? C.pri : isT ? C.priPale : "transparent",
                  color: isS ? C.white : C.text,
                  fontWeight: isT || isS ? 700 : 400,
                  fontSize: 14,
                  cursor: "pointer",
                  position: "relative",
                }}
              >
                {day}
                {ha && (
                  <div
                    style={{
                      position: "absolute",
                      bottom: 3,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: 5,
                      height: 5,
                      borderRadius: "50%",
                      background: isS ? C.white : C.pri,
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
      <h3 style={{ margin: `0 0 ${S.lg}px`, fontSize: 16, color: C.text }}>
        {sel === todayStr()
          ? "Today"
          : new Date(sel + "T12:00:00").toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
            })}
      </h3>
      {selTasks.length === 0 ? (
        <div
          style={{
            ...cardBase,
            textAlign: "center",
            padding: S.xxxl,
            color: C.textSec,
            fontSize: 14,
          }}
        >
          No recorded activity.
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: S.sm }}>
          {selTasks.map((task) => {
            const med = meds.find((m) => task.taskId.startsWith(m.id));
            const pet = pets.find((p) => p.id === med?.petId);
            return (
              <div
                key={task.taskId}
                style={{
                  ...cardBase,
                  background: C.doneBg,
                  padding: S.lg,
                  display: "flex",
                  alignItems: "center",
                  gap: S.md,
                }}
              >
                <div style={{ fontSize: 20 }}>{pet?.avatar}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 14, color: C.text }}>
                    {med?.name}{" "}
                    <span style={{ fontWeight: 400, color: C.textSec }}>
                      for {pet?.name}
                    </span>
                  </div>
                  <div style={{ fontSize: 12, color: C.textSec }}>
                    Completed
                    {task.completedAt
                      ? new Date(task.completedAt).toLocaleTimeString([], {
                          hour: "2- digit",
                          minute: "2-digit",
                        })
                      : ""}
                  </div>
                </div>
                <span style={{ fontSize: 18 }}>✅</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
// ─── More View ───────────────────────────────────────────────────
function MoreView({ pets, meds, completed, premium, onPremium }) {
  const tasks = buildTasks(meds, completed);
  const dc = tasks.filter((t) => t.status === "completed").length;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: S.xl }}>
      <div style={{ ...cardBase, padding: S.xl }}>
        <h3 style={{ margin: `0 0 ${S.lg}px`, fontSize: 17, color: C.text }}>
          📊 Stats
        </h3>
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: S.md }}
        >
          {[
            { l: "Total Pets", v: pets.length, i: "🐾" },
            { l: "Active Meds", v: meds.length, i: "💊" },
            { l: "Doses Today", v: `${dc}/${tasks.length}`, i: "✅" },
            {
              l: "All-Time",
              v: completed.length,
              i: "📈",
            },
          ].map((s) => (
            <div
              key={s.l}
              style={{
                background: C.bgInput,
                borderRadius: radius.md,
                padding: S.lg,
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: 22 }}>{s.i}</div>
              <div
                style={{
                  fontSize: 20,
                  fontWeight: 700,
                  color: C.text,
                  marginTop: S.xs,
                }}
              >
                {s.v}
              </div>
              <div style={{ fontSize: 12, color: C.textSec, marginTop: S.xs }}>
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div
        style={{
          background: premium
            ? `linear-gradient(135deg, ${C.pri},
${C.priDark})`
            : C.bgCard,
          borderRadius: radius.lg,
          padding: S.xl,
          border: premium ? "none" : `1.5px solid ${C.border}`,
          color: premium ? C.white : C.text,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: S.md,
          }}
        >
          <div>
            <h3 style={{ margin: `0 0 ${S.xs}px`, fontSize: 17 }}>
              {premium ? "✨ Premium Active" : "🔒 Upgrade to Premium"}
            </h3>
            <p style={{ margin: 0, fontSize: 13, opacity: 0.85 }}>
              {premium
                ? "Unlimited pets, interaction warnings, vet reports"
                : "$3.99/mo or $29.99/yr"}
            </p>
          </div>
          <button
            onClick={onPremium}
            style={{
              background: premium ? "rgba(255,255,255,0.2)" : C.pri,
              color: C.white,
              border: "none",
              borderRadius: radius.md,
              padding: `${S.md}px ${S.lg}px`,
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
              whiteSpace: "nowrap",
            }}
          >
            {premium ? "Manage" : "Try Free"}
          </button>
        </div>
      </div>
      <div style={{ ...cardBase, padding: S.xl }}>
        <h3 style={{ margin: `0 0 ${S.lg}px`, fontSize: 17, color: C.text }}>
          ⚙️ Settings
        </h3>
        {[
          "Notification Preferences",
          "Export Data (CSV)",
          "Multi-User Sharing",
          "Privacy Policy",
          "Help & Support",
        ].map((item, i, arr) => (
          <div
            key={item}
            style={{
              padding: `${S.md}px 0`,
              borderBottom:
                i < arr.length - 1 ? `1px solid ${C.borderLight}` : "none",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              cursor: "pointer",
            }}
          >
            <span style={{ fontSize: 15, color: C.text }}>{item}</span>
            <span style={{ color: C.textTer, fontSize: 16 }}>›</span>
          </div>
        ))}
      </div>
      <div
        style={{
          textAlign: "center",
          padding: S.xl,
          fontSize: 12,
          color: C.textTer,
        }}
      >
        Pet Medication Tracker v1.0
        <br />
        Made with 💚 for multi-pet households
      </div>
    </div>
  );
}
// ─── Main App ────────────────────────────────────────────────────
export default function App() {
  const [pets, setPets, pL] = useStore("pmt-pets2", DEFAULT_PETS);
  const [meds, setMeds, mL] = useStore("pmt-meds2", DEFAULT_MEDS);
  const [done, setDone, dL] = useStore("pmt-done2", []);
  const [prem, setPrem] = useStore("pmt-prem2", false);
  const [screen, setScreen] = useState("today");
  const [addPet, setAddPet] = useState(false);
  const [addMed, setAddMed] = useState(false);
  const [medPet, setMedPet] = useState(null);
  const [selPet, setSelPet] = useState(null);
  const [filter, setFilter] = useState("all");
  const [toast, setToast] = useState(null);
  const [showDone, setShowDone] = useState(false);
  if (!(pL && mL && dL))
    return (
      <div
        style={{
          minHeight: "100vh",
          background: C.bg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 48, marginBottom: S.md }}>🐾</div>
          <div style={{ color: C.textSec, fontSize: 15 }}>Loading...</div>
        </div>
      </div>
    );
  const notify = (m) => {
    setToast(m);
    setTimeout(() => setToast(null), 2500);
  };
  const doComplete = (id) => {
    setDone((p) => [
      ...p,
      { taskId: id, completedAt: new Date().toISOString() },
    ]);
    notify("✅ Dose marked complete!");
  };
  const doSnooze = (id, min) => notify(`⏰ Snoozed for ${min} minutes`);
  const doSkip = (id) => {
    setDone((p) => [
      ...p,
      { taskId: id, completedAt: new Date().toISOString(), skipped: true },
    ]);
    notify("⏭ Dose skipped");
  };
  const doAddPet = (p) => {
    setPets((v) => [...v, p]);
    setAddPet(false);
    notify(`🐾 ${p.name} added!`);
  };
  const doAddMed = (m) => {
    setMeds((v) => [...v, m]);
    setAddMed(false);
    setMedPet(null);
    notify(`💊 ${m.name} added!`);
  };
  const doDelMed = (id) => {
    setMeds((v) => v.filter((m) => m.id !== id));
    notify("Medication removed");
  };
  const openAddMed = (pid) => {
    setMedPet(pid || null);
    setAddMed(true);
  };
  const fm = filter === "all" ? meds : meds.filter((m) => m.petId === filter);
  const tasks = buildTasks(fm, done);
  const overdue = tasks.filter((t) => t.status === "overdue");
  const soon = tasks.filter((t) => t.status === "due_soon");
  const upcoming = tasks.filter((t) => t.status === "upcoming");
  const compl = tasks.filter((t) => t.status === "completed");
  const allDone = tasks.length > 0 && compl.length === tasks.length;
  const titles = {
    today: "Today",
    pets: "My Pets",
    history: "History",
    more: "More",
  };
  return (
    <div
      style={{
        minHeight: "100vh",
        background: C.bg,
        fontFamily:
          "-apple-system, 'SF Pro Rounded', 'SF Pro Text', BlinkMacSystemFont, sans-serif",
        maxWidth: 480,
        margin: "0 auto",
        position: "relative",
      }}
    >
      {/* ── Header ── */}
      <div
        style={{
          background: `linear-gradient(180deg, ${C.pri}12, ${C.bg})`,
          padding: `${S.lg}px ${S.xl}px 0`,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: S.xs,
          }}
        >
          <div>
            <div style={{ fontSize: 13, color: C.textSec, fontWeight: 500 }}>
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
              })}
            </div>
            <h1
              style={{
                margin: `${S.xs}px 0 0`,
                fontSize: 26,
                fontWeight: 700,
                color: C.text,
                letterSpacing: -0.5,
              }}
            >
              {titles[screen]}
            </h1>
          </div>
          {screen === "today" && (
            <button
              onClick={() => openAddMed()}
              style={{
                background: C.pri,
                color: C.white,
                border: "none",
                borderRadius: radius.md,
                padding: `${S.md}px ${S.lg}px`,
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              + Add
            </button>
          )}
        </div>
        {screen === "today" && (
          <div
            style={{
              display: "flex",
              gap: S.sm,
              overflowX: "auto",
              padding: `${S.md}px 0 ${S.lg}px`,
              scrollbarWidth: "none",
            }}
          >
            <button
              onClick={() => setFilter("all")}
              style={{
                padding: `${S.sm}px ${S.lg}px`,
                borderRadius: 20,
                border:
                  filter === "all"
                    ? `2px solid ${C.pri}`
                    : `1.5px solid ${C.border}`,
                background: filter === "all" ? C.priPale : C.bgCard,
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
                color: C.text,
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              All Pets
            </button>
            {pets.map((p) => (
              <button
                key={p.id}
                onClick={() => setFilter(p.id)}
                style={{
                  padding: `${S.sm}px ${S.lg}px`,
                  borderRadius: 20,
                  border:
                    filter === p.id
                      ? `2px solid
${C.pri}`
                      : `1.5px solid ${C.border}`,
                  background: filter === p.id ? C.priPale : C.bgCard,
                  fontSize: 13,
                  fontWeight: 500,
                  cursor: "pointer",
                  color: C.text,
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                  display: "flex",
                  alignItems: "center",
                  gap: S.xs,
                }}
              >
                {p.avatar} {p.name}
              </button>
            ))}
          </div>
        )}
      </div>
      {/* ── Content ── */}
      <div style={{ padding: `0 ${S.xl}px ${100 + S.lg}px` }}>
        {/* TODAY */}
        {screen === "today" && !selPet && (
          <>
            {allDone && (
              <div
                style={{
                  background: `linear-gradient(135deg, ${C.pri},
${C.priDark})`,
                  borderRadius: radius.lg,
                  padding: S.xxl,
                  marginBottom: S.xl,
                  textAlign: "center",
                  color: C.white,
                }}
              >
                <div style={{ fontSize: 40, marginBottom: S.sm }}>🎉</div>
                <div style={{ fontSize: 18, fontWeight: 700 }}>
                  All done for today!
                </div>
                <div style={{ fontSize: 14, opacity: 0.85, marginTop: S.xs }}>
                  {compl.length} doses completed
                </div>
              </div>
            )}
            {tasks.length === 0 && (
              <div
                style={{
                  textAlign: "center",
                  padding: `${S.xxxl + S.xl}px ${S.xl}px`,
                }}
              >
                <div style={{ fontSize: 48, marginBottom: S.md }}>🐾</div>
                <h3 style={{ margin: `0 0 ${S.sm}px`, color: C.text }}>
                  No tasks scheduled
                </h3>
                <p
                  style={{
                    margin: `0 0 ${S.xl}px`,
                    color: C.textSec,
                    fontSize: 14,
                  }}
                >
                  Add a pet and their medications to get started.
                </p>
                <button
                  onClick={() => setAddPet(true)}
                  style={{
                    background: C.pri,
                    color: C.white,
                    border: "none",
                    borderRadius: radius.md,
                    padding: `${S.md}px ${S.xxl}px`,
                    fontSize: 15,
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  + Add Pet
                </button>
              </div>
            )}
            {[
              { items: overdue, color: C.overdue, label: "Overdue" },
              { items: soon, color: C.warn, label: "Due Soon" },
              { items: upcoming, color: C.pri, label: "Upcoming" },
            ].map(
              ({ items, color, label }) =>
                items.length > 0 && (
                  <div key={label} style={{ marginBottom: S.xl }}>
                    <SectionDot
                      color={color}
                      label={label}
                      count={items.length}
                    />
                    {items.map((t) => (
                      <TaskCard
                        key={t.taskId}
                        task={t}
                        pet={pets.find((p) => p.id === t.petId)}
                        onComplete={doComplete}
                        onSnooze={doSnooze}
                        onSkip={doSkip}
                      />
                    ))}
                  </div>
                ),
            )}
            {compl.length > 0 && (
              <div style={{ marginBottom: S.xl }}>
                <button
                  onClick={() => setShowDone(!showDone)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: S.sm,
                    marginBottom: S.md,
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: 0,
                  }}
                >
                  <div
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: 4,
                      background: C.done,
                    }}
                  />
                  <span
                    style={{ fontSize: 14, fontWeight: 600, color: C.done }}
                  >
                    Completed ({compl.length})
                  </span>
                  <span
                    style={{ fontSize: 12, color: C.textTer, marginLeft: S.xs }}
                  >
                    {showDone ? "▲" : "▼"}
                  </span>
                </button>
                {showDone &&
                  compl.map((t) => (
                    <TaskCard
                      key={t.taskId}
                      task={t}
                      pet={pets.find((p) => p.id === t.petId)}
                      onComplete={() => {}}
                      onSnooze={() => {}}
                      onSkip={() => {}}
                    />
                  ))}
              </div>
            )}
            {tasks.length > 0 && compl.length < tasks.length && (
              <div
                style={{
                  textAlign: "center",
                  paddingTop: S.lg,
                  fontSize: 12,
                  color: C.textTer,
                }}
              >
                ← Swipe right to complete • Swipe left to snooze →
              </div>
            )}
          </>
        )}
        {/* PETS */}
        {screen === "pets" && !selPet && (
          <div style={{ display: "flex", flexDirection: "column", gap: S.xl }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: S.md,
              }}
            >
              {pets.map((pet) => {
                const n = meds.filter((m) => m.petId === pet.id).length;
                return (
                  <button
                    key={pet.id}
                    onClick={() => setSelPet(pet)}
                    style={{
                      ...cardBase,
                      padding: S.xl,
                      cursor: "pointer",
                      textAlign: "center",
                    }}
                  >
                    <div
                      style={{
                        width: 64,
                        height: 64,
                        borderRadius: radius.lg,
                        background: pet.color,
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 32,
                        marginBottom: S.sm,
                      }}
                    >
                      {pet.avatar}
                    </div>
                    <div
                      style={{ fontWeight: 600, fontSize: 16, color: C.text }}
                    >
                      {pet.name}
                    </div>
                    <div
                      style={{
                        fontSize: 12,
                        color: C.textSec,
                        marginTop: S.xs,
                      }}
                    >
                      {pet.breed || pet.species}
                    </div>
                    <div
                      style={{
                        fontSize: 12,
                        color: C.pri,
                        marginTop: S.sm,
                        fontWeight: 500,
                      }}
                    >
                      {n} med{n !== 1 ? "s" : ""}
                    </div>
                  </button>
                );
              })}
            </div>
            <button
              onClick={() => setAddPet(true)}
              style={{
                width: "100%",
                padding: S.lg,
                borderRadius: radius.lg,
                border: `2px dashed ${C.border}`,
                background: "transparent",
                fontSize: 15,
                color: C.pri,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              + Add New Pet
            </button>
          </div>
        )}
        {/* PET PROFILE */}
        {selPet && (
          <PetProfile
            pet={selPet}
            meds={meds}
            completed={done}
            onBack={() => setSelPet(null)}
            onAddMed={openAddMed}
            onComplete={doComplete}
            onDeleteMed={doDelMed}
          />
        )}
        {/* HISTORY */}
        {screen === "history" && !selPet && (
          <CalendarView completed={done} meds={meds} pets={pets} />
        )}
        {/* MORE */}
        {screen === "more" && !selPet && (
          <MoreView
            pets={pets}
            meds={meds}
            completed={done}
            premium={prem}
            onPremium={() => setPrem((v) => !v)}
          />
        )}
      </div>
      {/* ── Bottom Nav ── */}
      <div
        style={{
          position: "fixed",
          bottom: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "100%",
          maxWidth: 480,
          background: C.bgCard,
          borderTop: `1px solid ${C.border}`,
          display: "flex",
          justifyContent: "space-around",
          padding: `${S.sm}px 0 max(${S.sm}px, env(safe-area-inset-bottom))`,
          zIndex: 100,
        }}
      >
        {[
          { id: "today", label: "Today", icon: "📋" },
          { id: "pets", label: "Pets", icon: "🐾" },
          { id: "history", label: "History", icon: "📅" },
          { id: "more", label: "More", icon: "⚙️" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setScreen(tab.id);
              setSelPet(null);
            }}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: `${S.sm}px ${S.lg}px`,
              borderRadius: radius.md,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 2,
              color: screen === tab.id ? C.pri : C.textTer,
            }}
          >
            <span style={{ fontSize: 20 }}>{tab.icon}</span>
            <span
              style={{
                fontSize: 11,
                fontWeight: screen === tab.id ? 700 : 500,
              }}
            >
              {tab.label}
            </span>
          </button>
        ))}
      </div>
      {/* ── Modals ── */}
      {addPet && (
        <AddPetModal onClose={() => setAddPet(false)} onSave={doAddPet} />
      )}
      {addMed && (
        <AddMedModal
          pets={pets}
          onClose={() => {
            setAddMed(false);
            setMedPet(null);
          }}
          onSave={doAddMed}
          preselectedPetId={medPet}
        />
      )}
      {/* ── Toast ── */}
      {toast && (
        <div
          style={{
            position: "fixed",
            top: S.xl,
            left: "50%",
            transform: "translateX(-50%)",
            background: C.text,
            color: C.white,
            padding: `${S.md}px ${S.xxl}px`,
            borderRadius: radius.md,
            fontSize: 14,
            fontWeight: 500,
            zIndex: 9999,
            boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
            animation: "fadeIn 0.3s ease",
          }}
        >
          {toast}
        </div>
      )}
      <style>{`@keyframes fadeIn{from{opacity:0;transform:translateX(-50%)
translateY(-10px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}*{-webkit-tap-highlight-color:transparent}::-webkit-scrollbar{display:none}input,select,textarea{font-family:inherit}button:active{transform:scale(0.97)}`}</style>
    </div>
  );
}
