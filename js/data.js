/* ============================================================
   SEARN — Data Layer
   Mock data. In production, replace with API/WebSocket calls.
   ============================================================ */

const SEARN_DATA = {

  currentUser: {
    name:       "Rajan Kumar",
    initials:   "RK",
    unit:       "TN 09 AV 5678",
    role:       "ambulance",
    hospital:   "Apollo Hospitals, Chennai",
    license:    "TN22-20190023456",
    phone:      "+91 98765 43210",
    status:     "on_duty",
  },

  currentAlert: {
    id:         "#20032",
    severity:   "EXTREME",
    level:      5,
    distance:   "0.8 km",
    eta:        "~3 min",
    location:   "Anna Salai",
    city:       "Chennai",
    time:       "14:20",
    victims:    3,
    notes:      "Fire detected · Vehicle collision · Multiple injuries",
    coords:     { lat: 13.0827, lng: 80.2707 },
  },

  dispatchScore: {
    severity:     { value: 5.0, max: 5, color: "#C62828" },
    distance:     { value: 4.6, max: 5, color: "#E65100" },
    availability: { value: 4.0, max: 5, color: "#00897B" },
    traffic:      { value: 3.0, max: 5, color: "#2E7D32" },
    hospitalCap:  { value: 4.2, max: 5, color: "#1565C0" },
  },

  nearbyUnits: [
    { id: "TN 09 AV 5678", distance: "0.8 km", status: "assigned",  label: "You" },
    { id: "TN 09 AV 7890", distance: "1.4 km", status: "available", label: "" },
    { id: "TN 09 AV 5566", distance: "2.1 km", status: "busy",      label: "" },
  ],

  hospital: {
    name:       "Apollo Hospitals",
    dept:       "Emergency Dept",
    doctor:     "Dr. Priya Sharma",
    incomingPatients: [
      {
        id: "A", severity: "EXTREME", eta: 3, alertId: "#20032",
        victims: 3, ambulance: "TN 09 AV 5678", location: "Anna Salai",
        progress: 65, prepare: ["Trauma Team","Operation Room","Emergency Bed","Blood Bank"],
      },
      {
        id: "B", severity: "MAJOR", eta: 8, alertId: "#20031",
        victims: 2, ambulance: "TN 09 AV 7890", location: "Vadapalani",
        progress: 28, prepare: ["X-Ray Ready","Bed 12 Reserved"],
      },
    ],
    beds: { critical: 3, busy: 5, available: 4, reserved: 2 },
    staff: [
      { name: "Dr. Anand Krishnan", role: "Trauma Surgery",    status: "ready" },
      { name: "Dr. Meena Suresh",   role: "Anaesthesiology",   status: "standby" },
      { name: "Nurse Divya",        role: "Emergency Nursing",  status: "ready" },
    ],
  },

  ngo: {
    name:       "Chennai Rescue NGO",
    zone:       "Zone 3",
    stats: {
      incidents:  12,
      volunteers: 8,
      funds:      "₹2.4L",
      lives:      34,
    },
    fund: { raised: 240000, target: 500000, donors: 127 },
    volunteers: [
      { name: "Muthu Vel",  role: "Paramedic",     distance: "0.5 km", status: "enroute" },
      { name: "Kavitha R.", role: "First Aid",      distance: "On site", status: "onsite" },
      { name: "Suresh M.",  role: "Logistics",      distance: "0.8 km", status: "standby" },
    ],
    cameraStats: { model: "YOLOv8", online: 48, total: 52, alertsToday: 14, falseAlerts: 2 },
  },

  routes: [
    { label: "Fastest",   km: "0.8", color: "#2E7D32", type: "solid" },
    { label: "Alternate", km: "1.2", color: "#E65100", type: "dashed" },
    { label: "Traffic",   km: "2.1", color: "#C62828", type: "dotted" },
  ],
};

// Status badge mappings
const STATUS_BADGE = {
  assigned:  { cls: "badge--primary",  label: "Assigned" },
  available: { cls: "badge--success",  label: "Available" },
  busy:      { cls: "badge--warning",  label: "Busy" },
  ready:     { cls: "badge--success",  label: "Ready" },
  standby:   { cls: "badge--neutral",  label: "Standby" },
  enroute:   { cls: "badge--warning",  label: "En Route" },
  onsite:    { cls: "badge--primary",  label: "On Site" },
};

const SEVERITY_CONFIG = {
  EXTREME: { cls: "badge--danger",  strip: "card-strip--danger",  label: "⚠ EXTREME" },
  MAJOR:   { cls: "badge--warning", strip: "card-strip--warning", label: "! MAJOR" },
  MINOR:   { cls: "badge--neutral", strip: "card-strip--primary", label: "· MINOR" },
};
