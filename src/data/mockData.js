// ─── Mock Users ───────────────────────────────────────────────────────────────
export const USERS = {
  "student@payzuno.com": { password: "student123", role: "student", name: "Ravi Kumar",    avatar: "RK" },
  "college@payzuno.com": { password: "college123", role: "college", name: "Admin - MLRIT", avatar: "ML" },
  "nbfc@payzuno.com":    { password: "nbfc123",    role: "nbfc",    name: "NBFC Manager",  avatar: "NB" },
  "admin@payzuno.com":   { password: "admin123",   role: "admin",   name: "PayZuno Admin", avatar: "PZ" },
};

// ─── Student Data ─────────────────────────────────────────────────────────────
export const studentLoans = [
  { sem: "Sem 1", amount: "₹45,000", status: "Closed",  emi: "₹9,000",  paid: 5, total: 5 },
  { sem: "Sem 2", amount: "₹45,000", status: "Active",  emi: "₹9,000",  paid: 3, total: 5 },
  { sem: "Sem 3", amount: "₹48,000", status: "Pending", emi: "₹9,600",  paid: 0, total: 5 },
];

export const emiSchedule = [
  { month: "Nov 2024", amount: "₹9,000", status: "Paid",     date: "05 Nov" },
  { month: "Dec 2024", amount: "₹9,000", status: "Paid",     date: "03 Dec" },
  { month: "Jan 2025", amount: "₹9,000", status: "Paid",     date: "07 Jan" },
  { month: "Feb 2025", amount: "₹9,000", status: "Due",      date: "05 Feb" },
  { month: "Mar 2025", amount: "₹9,000", status: "Upcoming", date: "05 Mar" },
];

export const studentDocuments = [
  { name: "10th Marksheet",    status: "Verified", held: "College"  },
  { name: "12th Marksheet",    status: "Verified", held: "College"  },
  { name: "Transfer Certificate", status: "Verified", held: "College" },
  { name: "EAMCET Rank Card",  status: "Uploaded", held: "PayZuno" },
  { name: "Income Certificate",status: "Uploaded", held: "PayZuno" },
];

// ─── College Data ─────────────────────────────────────────────────────────────
export const collegeStudents = [
  { name: "Ravi Kumar",  id: "CSE045",  sem: "Sem 3", cgpa: 7.8, backlogs: 0, emi: "Current", loan: "Active"  },
  { name: "Priya Reddy", id: "CSE072",  sem: "Sem 2", cgpa: 7.2, backlogs: 1, emi: "Current", loan: "Active"  },
  { name: "Arjun Nair",  id: "ECE034",  sem: "Sem 4", cgpa: 6.5, backlogs: 2, emi: "Overdue", loan: "Blocked" },
  { name: "Sneha Patel", id: "MECH019", sem: "Sem 1", cgpa: 8.1, backlogs: 0, emi: "N/A",     loan: "Applied" },
  { name: "Kiran Babu",  id: "CSE088",  sem: "Sem 3", cgpa: 5.9, backlogs: 3, emi: "Overdue", loan: "Blocked" },
];

export const certificateCustody = [
  { name: "Ravi Kumar",  certs: "10th, 12th, TC", date: "Aug 2022", status: "Shared Custody" },
  { name: "Priya Reddy", certs: "10th, 12th, TC", date: "Aug 2023", status: "Shared Custody" },
  { name: "Arjun Nair",  certs: "10th, 12th, TC", date: "Aug 2022", status: "Locked (Default)" },
  { name: "Rohan Mehta", certs: "10th, 12th, TC", date: "Aug 2021", status: "Released" },
];

// ─── NBFC Data ────────────────────────────────────────────────────────────────
export const loanPipeline = [
  { name: "Sneha Patel", college: "MLRIT", sem: "Sem 1", amount: 42000, score: 82, status: "Ready to Sanction" },
  { name: "Mohan Das",   college: "MLRIT", sem: "Sem 2", amount: 45000, score: 71, status: "Docs Pending"      },
  { name: "Kavya Singh", college: "VJIT",  sem: "Sem 1", amount: 48000, score: 78, status: "Ready to Sanction" },
  { name: "Rahul Teja",  college: "MLRIT", sem: "Sem 3", amount: 40000, score: 65, status: "Under Review"      },
];

export const nbfcCollections = [
  { date: "01 Feb 2025", desc: "EMI Collections — Jan Batch", amount: "₹2,23,200", status: "Settled"  },
  { date: "01 Jan 2025", desc: "EMI Collections — Dec Batch", amount: "₹2,20,400", status: "Settled"  },
  { date: "01 Mar 2025", desc: "EMI Collections — Feb Batch", amount: "₹2,25,000", status: "Upcoming" },
];

// ─── Admin Data ───────────────────────────────────────────────────────────────
export const collegePartners = [
  { name: "MLRIT",  location: "Hyderabad", students: 178, loans: 156, rate: "94.2%", commission: "1.2%" },
  { name: "VJIT",   location: "Hyderabad", students: 84,  loans: 62,  rate: "87.1%", commission: "1.0%" },
  { name: "GRIET",  location: "Hyderabad", students: 50,  loans: 30,  rate: "91.8%", commission: "1.5%" },
];

export const nbfcPartners = [
  { name: "Muthoot Finance",   deployed: "₹78.4L", rate: "9.5%",  share: "0.8%", dpd: "1.8%" },
  { name: "Mannapuram Finance",deployed: "₹28.2L", rate: "10.2%", share: "0.9%", dpd: "3.1%" },
];
