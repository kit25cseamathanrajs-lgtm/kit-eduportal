import { useState, useEffect, useRef } from "react";
import {
  BarChart, Bar, LineChart, Line, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";

// ─── MOCK DATA ────────────────────────────────────────────────────────────────
const STUDENTS = [
  { id: 1, name: "Arun Kumar", roll: "21CS001", dept: "CS", year: 3, attendance: 82, cgpa: 8.4, risk: "low" },
  { id: 2, name: "Priya Devi", roll: "21CS002", dept: "CS", year: 3, attendance: 61, cgpa: 6.1, risk: "high" },
  { id: 3, name: "Karthik R", roll: "21CS003", dept: "CS", year: 3, attendance: 74, cgpa: 7.2, risk: "medium" },
  { id: 4, name: "Meena S", roll: "21AI001", dept: "AI&DS", year: 2, attendance: 90, cgpa: 9.1, risk: "low" },
  { id: 5, name: "Surya P", roll: "21AI002", dept: "AI&DS", year: 2, attendance: 55, cgpa: 5.8, risk: "high" },
  { id: 6, name: "Divya K", roll: "21AI003", dept: "AI&DS", year: 2, attendance: 78, cgpa: 7.9, risk: "low" },
];

const COURSES = [
  { id: 1, code: "CS301", name: "Data Structures", dept: "CS", teacher: "Dr. Ramesh", enrolled: 58, credits: 4 },
  { id: 2, code: "CS302", name: "Operating Systems", dept: "CS", teacher: "Dr. Kavitha", enrolled: 55, credits: 3 },
  { id: 3, code: "AI201", name: "Machine Learning", dept: "AI&DS", teacher: "Dr. Pradeep", enrolled: 62, credits: 4 },
  { id: 4, code: "AI202", name: "Deep Learning", dept: "AI&DS", teacher: "Dr. Selvi", enrolled: 48, credits: 3 },
  { id: 5, code: "CS303", name: "Database Systems", dept: "CS", teacher: "Dr. Ramesh", enrolled: 60, credits: 3 },
];

const ASSIGNMENTS = [
  { id: 1, title: "Linked List Implementation", course: "CS301", due: "2026-08-20", submitted: 45, total: 58, status: "active" },
  { id: 2, title: "Process Scheduling Simulator", course: "CS302", due: "2026-08-18", submitted: 55, total: 55, status: "closed" },
  { id: 3, title: "Neural Network from Scratch", course: "AI201", due: "2026-08-25", submitted: 20, total: 62, status: "active" },
  { id: 4, title: "CNN Image Classifier", course: "AI202", due: "2026-08-22", submitted: 30, total: 48, status: "active" },
];

const PERFORMANCE_DATA = [
  { subject: "Data Structures", score: 72, avg: 68 },
  { subject: "OS", score: 65, avg: 70 },
  { subject: "Machine Learning", score: 80, avg: 72 },
  { subject: "DBMS", score: 58, avg: 65 },
  { subject: "Deep Learning", score: 76, avg: 69 },
];

const ATTENDANCE_TREND = [
  { month: "Mar", pct: 88 }, { month: "Apr", pct: 80 }, { month: "May", pct: 74 },
  { month: "Jun", pct: 65 }, { month: "Jul", pct: 70 }, { month: "Aug", pct: 82 },
];

const RADAR_DATA = [
  { subject: "Attendance", A: 82 }, { subject: "Assignments", A: 75 },
  { subject: "Exams", A: 68 }, { subject: "Projects", A: 85 }, { subject: "Participation", A: 60 },
];

const DEPT_STATS = [
  { dept: "CS", students: 120, avgCGPA: 7.4, avgAttendance: 76 },
  { dept: "AI&DS", students: 95, avgCGPA: 7.8, avgAttendance: 79 },
  { dept: "ECE", students: 110, avgCGPA: 7.1, avgAttendance: 74 },
  { dept: "MECH", students: 100, avgCGPA: 6.9, avgAttendance: 72 },
];

// ─── COLORS & THEME ───────────────────────────────────────────────────────────
const C = {
  indigo: "#4F46E5", indigoLight: "#818CF8", indigoDark: "#3730A3",
  slate: "#0F172A", slateCard: "#1E293B", slateBorder: "#334155",
  text: "#F1F5F9", textMuted: "#94A3B8",
  green: "#10B981", yellow: "#F59E0B", red: "#EF4444",
  teal: "#14B8A6", purple: "#A855F7",
};

// ─── SMALL COMPONENTS ─────────────────────────────────────────────────────────
const Badge = ({ color, children }) => {
  const colors = {
    green: "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30",
    yellow: "bg-amber-500/20 text-amber-400 border border-amber-500/30",
    red: "bg-red-500/20 text-red-400 border border-red-500/30",
    indigo: "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30",
    purple: "bg-purple-500/20 text-purple-300 border border-purple-500/30",
  };
  return <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${colors[color]}`}>{children}</span>;
};

const StatCard = ({ icon, label, value, sub, color = "indigo" }) => {
  const accent = { indigo: "#4F46E5", green: "#10B981", yellow: "#F59E0B", red: "#EF4444", teal: "#14B8A6", purple: "#A855F7" };
  return (
    <div style={{ background: C.slateCard, border: `1px solid ${C.slateBorder}`, borderTop: `3px solid ${accent[color]}` }}
      className="rounded-xl p-4 flex flex-col gap-1">
      <div className="flex justify-between items-start">
        <span style={{ color: C.textMuted }} className="text-sm">{label}</span>
        <span className="text-xl">{icon}</span>
      </div>
      <div style={{ color: C.text }} className="text-2xl font-bold">{value}</div>
      {sub && <div style={{ color: C.textMuted }} className="text-xs">{sub}</div>}
    </div>
  );
};

const Card = ({ children, className = "" }) => (
  <div style={{ background: C.slateCard, border: `1px solid ${C.slateBorder}` }}
    className={`rounded-xl p-5 ${className}`}>
    {children}
  </div>
);

const SectionTitle = ({ children }) => (
  <h2 style={{ color: C.text }} className="text-lg font-semibold mb-4">{children}</h2>
);

// ─── AI CHAT ──────────────────────────────────────────────────────────────────
function AIAdvisor({ context }) {
  const [messages, setMessages] = useState([
    { role: "assistant", content: `Hi! I'm your AI Academic Advisor 🎓\n\nI can analyze student performance, identify at-risk students, suggest improvements, and answer questions about the academic data. Ask me anything!` }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const userMsg = { role: "user", content: input };
    const newMsgs = [...messages, userMsg];
    setMessages(newMsgs);
    setInput("");
    setLoading(true);

    try {
      const systemPrompt = `You are an AI Academic Advisor for KIT (Kalaignar Karunanidhi Institute of Technology).
You have access to the following academic data:

STUDENTS:
${JSON.stringify(STUDENTS, null, 2)}

COURSES:
${JSON.stringify(COURSES, null, 2)}

ASSIGNMENTS:
${JSON.stringify(ASSIGNMENTS, null, 2)}

DEPARTMENT STATS:
${JSON.stringify(DEPT_STATS, null, 2)}

Current user context: ${context}

Provide insightful, specific, actionable academic advice. Be concise (3-5 sentences max). 
Identify patterns, risks, and recommendations. Use emojis sparingly for clarity.
When mentioning students at risk (attendance < 65% or cgpa < 6.5), flag them clearly.`;

      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          system: systemPrompt,
          messages: newMsgs.map(m => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      const reply = data.content?.[0]?.text || "Sorry, I couldn't process that.";
      setMessages(prev => [...prev, { role: "assistant", content: reply }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: "assistant", content: "⚠️ Connection error. Please try again." }]);
    }
    setLoading(false);
  };

  return (
    <Card className="flex flex-col h-96">
      <div className="flex items-center gap-2 mb-3">
        <div style={{ background: "linear-gradient(135deg,#4F46E5,#A855F7)" }} className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-bold">AI</div>
        <div>
          <div style={{ color: C.text }} className="font-semibold text-sm">Academic AI Advisor</div>
          <div style={{ color: C.green }} className="text-xs flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block"></span>Live · Powered by Claude</div>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto space-y-3 pr-1" style={{ scrollbarWidth: "thin" }}>
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div style={{
              background: m.role === "user" ? C.indigo : "#273148",
              color: C.text, maxWidth: "85%", borderRadius: m.role === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px"
            }} className="px-3 py-2 text-sm whitespace-pre-wrap">
              {m.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div style={{ background: "#273148", color: C.textMuted, borderRadius: "16px 16px 16px 4px" }} className="px-3 py-2 text-sm flex gap-1 items-center">
              <span className="animate-bounce" style={{ animationDelay: "0ms" }}>●</span>
              <span className="animate-bounce" style={{ animationDelay: "150ms" }}>●</span>
              <span className="animate-bounce" style={{ animationDelay: "300ms" }}>●</span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>
      <div className="flex gap-2 mt-3">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && send()}
          placeholder="Ask about students, performance, risks..."
          style={{ background: "#273148", border: `1px solid ${C.slateBorder}`, color: C.text }}
          className="flex-1 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500 transition-colors"
        />
        <button onClick={send} disabled={loading || !input.trim()}
          style={{ background: loading ? C.slateBorder : C.indigo }} className="px-4 rounded-lg text-white text-sm font-medium transition-all hover:opacity-90 disabled:opacity-50">
          Send
        </button>
      </div>
    </Card>
  );
}

// ─── VIEWS ────────────────────────────────────────────────────────────────────

function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 style={{ color: C.text }} className="text-2xl font-bold">Admin Dashboard</h1>
        <p style={{ color: C.textMuted }} className="text-sm mt-1">KIT Academic Overview · Aug 2026</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard icon="👥" label="Total Students" value="1,240" sub="+42 this sem" color="indigo" />
        <StatCard icon="🧑‍🏫" label="Faculty" value="86" sub="8 departments" color="teal" />
        <StatCard icon="📚" label="Active Courses" value="124" sub="Sem VI running" color="purple" />
        <StatCard icon="⚠️" label="At-Risk Students" value="47" sub="Need intervention" color="red" />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <SectionTitle>Department Performance</SectionTitle>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={DEPT_STATS}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.slateBorder} />
              <XAxis dataKey="dept" stroke={C.textMuted} tick={{ fill: C.textMuted, fontSize: 12 }} />
              <YAxis stroke={C.textMuted} tick={{ fill: C.textMuted, fontSize: 12 }} />
              <Tooltip contentStyle={{ background: C.slateCard, border: `1px solid ${C.slateBorder}`, borderRadius: 8, color: C.text }} />
              <Legend />
              <Bar dataKey="avgCGPA" name="Avg CGPA" fill={C.indigo} radius={[4, 4, 0, 0]} />
              <Bar dataKey="avgAttendance" name="Avg Attendance" fill={C.teal} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <AIAdvisor context="admin viewing department overview" />
      </div>

      <Card>
        <SectionTitle>All Students</SectionTitle>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ color: C.textMuted, borderBottom: `1px solid ${C.slateBorder}` }}>
                {["Roll No", "Name", "Dept", "Year", "Attendance", "CGPA", "Risk"].map(h => (
                  <th key={h} className="text-left py-2 pr-4 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {STUDENTS.map(s => (
                <tr key={s.id} style={{ borderBottom: `1px solid ${C.slateBorder}22`, color: C.text }} className="hover:bg-white/5 transition-colors">
                  <td className="py-2.5 pr-4 font-mono text-xs" style={{ color: C.textMuted }}>{s.roll}</td>
                  <td className="pr-4 font-medium">{s.name}</td>
                  <td className="pr-4"><Badge color="indigo">{s.dept}</Badge></td>
                  <td className="pr-4">Year {s.year}</td>
                  <td className="pr-4">
                    <div className="flex items-center gap-2">
                      <div style={{ background: C.slateBorder, borderRadius: 4, width: 60, height: 6 }}>
                        <div style={{ width: `${s.attendance}%`, background: s.attendance < 65 ? C.red : s.attendance < 75 ? C.yellow : C.green, height: "100%", borderRadius: 4 }} />
                      </div>
                      <span className="text-xs">{s.attendance}%</span>
                    </div>
                  </td>
                  <td className="pr-4 font-semibold">{s.cgpa}</td>
                  <td><Badge color={s.risk === "low" ? "green" : s.risk === "medium" ? "yellow" : "red"}>{s.risk}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function TeacherDashboard() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="space-y-6">
      <div>
        <h1 style={{ color: C.text }} className="text-2xl font-bold">Teacher Dashboard</h1>
        <p style={{ color: C.textMuted }} className="text-sm mt-1">Dr. Ramesh · CS Department</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard icon="📖" label="My Courses" value="2" sub="CS301 · CS303" color="indigo" />
        <StatCard icon="👨‍🎓" label="Total Students" value="118" sub="Across both courses" color="teal" />
        <StatCard icon="📝" label="Pending Reviews" value="25" sub="Assignments to grade" color="yellow" />
        <StatCard icon="⚠️" label="Low Attendance" value="8" sub="Below 65%" color="red" />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <SectionTitle>My Courses</SectionTitle>
          <div className="space-y-3">
            {COURSES.filter(c => c.teacher === "Dr. Ramesh").map(c => (
              <div key={c.id} style={{ background: "#273148", borderRadius: 10, border: `1px solid ${C.slateBorder}` }} className="p-4 flex justify-between items-center">
                <div>
                  <div style={{ color: C.text }} className="font-semibold">{c.name}</div>
                  <div style={{ color: C.textMuted }} className="text-xs mt-0.5">{c.code} · {c.enrolled} students · {c.credits} credits</div>
                </div>
                <Badge color="indigo">{c.dept}</Badge>
              </div>
            ))}
          </div>

          <div className="mt-4">
            <SectionTitle>Assignments Status</SectionTitle>
            <div className="space-y-3">
              {ASSIGNMENTS.slice(0, 2).map(a => (
                <div key={a.id} style={{ background: "#273148", borderRadius: 10 }} className="p-3">
                  <div className="flex justify-between items-start mb-2">
                    <div style={{ color: C.text }} className="text-sm font-medium">{a.title}</div>
                    <Badge color={a.status === "active" ? "green" : "yellow"}>{a.status}</Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <div style={{ background: C.slateBorder, borderRadius: 4, flex: 1, height: 6 }}>
                      <div style={{ width: `${(a.submitted / a.total) * 100}%`, background: C.indigo, height: "100%", borderRadius: 4 }} />
                    </div>
                    <span style={{ color: C.textMuted }} className="text-xs">{a.submitted}/{a.total}</span>
                  </div>
                  <div style={{ color: C.textMuted }} className="text-xs mt-1">Due: {a.due}</div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <AIAdvisor context="teacher Dr. Ramesh viewing CS301 and CS303 courses" />
      </div>

      <Card>
        <SectionTitle>Student Performance · CS301</SectionTitle>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={STUDENTS.slice(0, 3).map(s => ({ name: s.name.split(" ")[0], attendance: s.attendance, cgpa: s.cgpa * 10 }))}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.slateBorder} />
            <XAxis dataKey="name" stroke={C.textMuted} tick={{ fill: C.textMuted, fontSize: 12 }} />
            <YAxis stroke={C.textMuted} tick={{ fill: C.textMuted, fontSize: 12 }} />
            <Tooltip contentStyle={{ background: C.slateCard, border: `1px solid ${C.slateBorder}`, borderRadius: 8, color: C.text }} />
            <Legend />
            <Bar dataKey="attendance" name="Attendance %" fill={C.teal} radius={[4, 4, 0, 0]} />
            <Bar dataKey="cgpa" name="CGPA ×10" fill={C.purple} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}

function StudentDashboard() {
  const student = STUDENTS[0]; // Arun Kumar

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <div style={{ background: "linear-gradient(135deg,#4F46E5,#14B8A6)", width: 56, height: 56, borderRadius: 16 }} className="flex items-center justify-center text-white text-xl font-bold">A</div>
        <div>
          <h1 style={{ color: C.text }} className="text-2xl font-bold">{student.name}</h1>
          <p style={{ color: C.textMuted }} className="text-sm">{student.roll} · {student.dept} · Year {student.year}</p>
        </div>
        <div className="ml-auto"><Badge color={student.risk === "low" ? "green" : "red"}>Risk: {student.risk}</Badge></div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard icon="📊" label="CGPA" value={student.cgpa} sub="Above avg (7.2)" color="green" />
        <StatCard icon="🎯" label="Attendance" value={`${student.attendance}%`} sub="75% required" color={student.attendance < 75 ? "yellow" : "green"} />
        <StatCard icon="📝" label="Pending" value="2" sub="Assignments due" color="yellow" />
        <StatCard icon="🏆" label="Rank" value="#12" sub="In department" color="indigo" />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <SectionTitle>Subject Performance</SectionTitle>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={PERFORMANCE_DATA} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke={C.slateBorder} />
              <XAxis type="number" stroke={C.textMuted} tick={{ fill: C.textMuted, fontSize: 11 }} domain={[0, 100]} />
              <YAxis type="category" dataKey="subject" stroke={C.textMuted} tick={{ fill: C.textMuted, fontSize: 11 }} width={90} />
              <Tooltip contentStyle={{ background: C.slateCard, border: `1px solid ${C.slateBorder}`, borderRadius: 8, color: C.text }} />
              <Legend />
              <Bar dataKey="score" name="Your Score" fill={C.indigo} radius={[0, 4, 4, 0]} />
              <Bar dataKey="avg" name="Class Avg" fill={C.teal} radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <SectionTitle>Attendance Trend</SectionTitle>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={ATTENDANCE_TREND}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.slateBorder} />
              <XAxis dataKey="month" stroke={C.textMuted} tick={{ fill: C.textMuted, fontSize: 12 }} />
              <YAxis stroke={C.textMuted} tick={{ fill: C.textMuted, fontSize: 12 }} domain={[50, 100]} />
              <Tooltip contentStyle={{ background: C.slateCard, border: `1px solid ${C.slateBorder}`, borderRadius: 8, color: C.text }} />
              <Line type="monotone" dataKey="pct" name="Attendance %" stroke={C.indigo} strokeWidth={2} dot={{ fill: C.indigo, r: 4 }} />
              <Line type="monotone" dataKey={() => 75} name="Required (75%)" stroke={C.red} strokeDasharray="5 5" strokeWidth={1.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <SectionTitle>Academic Radar</SectionTitle>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={RADAR_DATA}>
              <PolarGrid stroke={C.slateBorder} />
              <PolarAngleAxis dataKey="subject" tick={{ fill: C.textMuted, fontSize: 11 }} />
              <Radar name="Performance" dataKey="A" stroke={C.indigo} fill={C.indigo} fillOpacity={0.25} strokeWidth={2} />
              <Tooltip contentStyle={{ background: C.slateCard, border: `1px solid ${C.slateBorder}`, borderRadius: 8, color: C.text }} />
            </RadarChart>
          </ResponsiveContainer>
        </Card>

        <AIAdvisor context={`student ${student.name}, roll ${student.roll}, CGPA ${student.cgpa}, attendance ${student.attendance}%, risk level ${student.risk}`} />
      </div>

      <Card>
        <SectionTitle>Pending Assignments</SectionTitle>
        <div className="space-y-3">
          {ASSIGNMENTS.filter(a => a.status === "active").map(a => (
            <div key={a.id} style={{ background: "#273148", borderRadius: 10, border: `1px solid ${C.slateBorder}` }} className="p-4 flex justify-between items-center">
              <div>
                <div style={{ color: C.text }} className="font-medium text-sm">{a.title}</div>
                <div style={{ color: C.textMuted }} className="text-xs mt-0.5">{a.course} · Due {a.due}</div>
              </div>
              <button style={{ background: C.indigo, color: "white", borderRadius: 8, padding: "6px 16px", fontSize: 13 }} className="hover:opacity-90 transition-opacity font-medium">
                Submit
              </button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function CoursesView() {
  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState("All");
  const filtered = COURSES.filter(c =>
    (deptFilter === "All" || c.dept === deptFilter) &&
    (c.name.toLowerCase().includes(search.toLowerCase()) || c.code.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 style={{ color: C.text }} className="text-2xl font-bold">Courses</h1>
        <p style={{ color: C.textMuted }} className="text-sm mt-1">All active courses this semester</p>
      </div>
      <div className="flex gap-3 flex-wrap">
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search courses..."
          style={{ background: C.slateCard, border: `1px solid ${C.slateBorder}`, color: C.text }}
          className="flex-1 min-w-48 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500" />
        {["All", "CS", "AI&DS", "ECE"].map(d => (
          <button key={d} onClick={() => setDeptFilter(d)}
            style={{ background: deptFilter === d ? C.indigo : C.slateCard, border: `1px solid ${deptFilter === d ? C.indigo : C.slateBorder}`, color: deptFilter === d ? "white" : C.textMuted }}
            className="px-4 py-2 rounded-lg text-sm transition-all">
            {d}
          </button>
        ))}
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map(c => (
          <Card key={c.id} className="hover:border-indigo-500 transition-colors cursor-pointer">
            <div className="flex justify-between items-start mb-3">
              <div>
                <div style={{ color: C.indigo, fontSize: 12, fontWeight: 600, letterSpacing: "0.05em" }}>{c.code}</div>
                <div style={{ color: C.text }} className="font-semibold text-base mt-0.5">{c.name}</div>
              </div>
              <Badge color="indigo">{c.dept}</Badge>
            </div>
            <div style={{ color: C.textMuted }} className="text-sm">{c.teacher}</div>
            <div className="flex gap-4 mt-3 text-xs" style={{ color: C.textMuted }}>
              <span>👥 {c.enrolled} enrolled</span>
              <span>⭐ {c.credits} credits</span>
            </div>
            <button style={{ marginTop: 12, background: `${C.indigo}22`, color: C.indigoLight, border: `1px solid ${C.indigo}44`, borderRadius: 8, width: "100%", padding: "8px" }}
              className="text-sm font-medium hover:bg-indigo-500/20 transition-colors">
              View Details & Enroll
            </button>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ─── LAYOUT ───────────────────────────────────────────────────────────────────
const NAV_ITEMS = {
  admin: [
    { id: "dashboard", label: "Dashboard", icon: "🏠" },
    { id: "courses", label: "Courses", icon: "📚" },
    { id: "students", label: "Students", icon: "👥" },
    { id: "reports", label: "Reports", icon: "📊" },
  ],
  teacher: [
    { id: "dashboard", label: "Dashboard", icon: "🏠" },
    { id: "courses", label: "My Courses", icon: "📚" },
    { id: "attendance", label: "Attendance", icon: "✅" },
    { id: "assignments", label: "Assignments", icon: "📝" },
  ],
  student: [
    { id: "dashboard", label: "Dashboard", icon: "🏠" },
    { id: "courses", label: "Courses", icon: "📚" },
    { id: "assignments", label: "Assignments", icon: "📝" },
    { id: "results", label: "Results", icon: "🏆" },
  ],
};

export default function App() {
  const [role, setRole] = useState(null);
  const [page, setPage] = useState("dashboard");

  // Login Screen
  if (!role) {
    return (
      <div style={{ background: C.slate, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ maxWidth: 440, width: "100%", padding: "0 16px" }}>
          <div className="text-center mb-8">
            <div style={{ display: "inline-flex", background: "linear-gradient(135deg,#4F46E5,#A855F7)", borderRadius: 16, width: 56, height: 56, alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
              <span className="text-2xl">🎓</span>
            </div>
            <h1 style={{ color: C.text, fontSize: 28, fontWeight: 700 }}>KIT EduPortal</h1>
            <p style={{ color: C.textMuted, marginTop: 6, fontSize: 14 }}>AI-Powered Education Management System</p>
          </div>

          <div style={{ background: C.slateCard, border: `1px solid ${C.slateBorder}`, borderRadius: 16, padding: 28 }}>
            <p style={{ color: C.textMuted, fontSize: 13, marginBottom: 20, textAlign: "center" }}>Select your role to continue</p>
            <div className="space-y-3">
              {[
                { role: "admin", label: "Administrator", sub: "Full access · Reports · AI insights", icon: "🛡️" },
                { role: "teacher", label: "Teacher", sub: "Dr. Ramesh · CS Department", icon: "🧑‍🏫" },
                { role: "student", label: "Student", sub: "Arun Kumar · 21CS001", icon: "🎓" },
              ].map(r => (
                <button key={r.role} onClick={() => { setRole(r.role); setPage("dashboard"); }}
                  style={{ width: "100%", background: "#273148", border: `1px solid ${C.slateBorder}`, borderRadius: 12, padding: "14px 16px", textAlign: "left", cursor: "pointer", transition: "all 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = C.indigo}
                  onMouseLeave={e => e.currentTarget.style.borderColor = C.slateBorder}>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{r.icon}</span>
                    <div>
                      <div style={{ color: C.text, fontWeight: 600 }}>{r.label}</div>
                      <div style={{ color: C.textMuted, fontSize: 12 }}>{r.sub}</div>
                    </div>
                    <span style={{ color: C.textMuted, marginLeft: "auto" }}>→</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <p style={{ color: C.textMuted, fontSize: 12, textAlign: "center", marginTop: 16 }}>
            Kalaignar Karunanidhi Institute of Technology · BUILDATHON 2026
          </p>
        </div>
      </div>
    );
  }

  const navItems = NAV_ITEMS[role];
  const roleLabel = { admin: "Administrator", teacher: "Dr. Ramesh", student: "Arun Kumar" }[role];

  const renderPage = () => {
    if (page === "courses") return <CoursesView />;
    if (role === "admin") return <AdminDashboard />;
    if (role === "teacher") return <TeacherDashboard />;
    return <StudentDashboard />;
  };

  return (
    <div style={{ background: C.slate, minHeight: "100vh", display: "flex" }}>
      {/* Sidebar */}
      <div style={{ width: 220, background: C.slateCard, borderRight: `1px solid ${C.slateBorder}`, display: "flex", flexDirection: "column", flexShrink: 0 }}>
        <div style={{ padding: "20px 16px", borderBottom: `1px solid ${C.slateBorder}` }}>
          <div className="flex items-center gap-2">
            <div style={{ background: "linear-gradient(135deg,#4F46E5,#A855F7)", width: 32, height: 32, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ color: "white", fontSize: 16 }}>🎓</span>
            </div>
            <div>
              <div style={{ color: C.text, fontWeight: 700, fontSize: 14 }}>KIT Portal</div>
              <div style={{ color: C.textMuted, fontSize: 10 }}>EduManage AI</div>
            </div>
          </div>
        </div>

        <nav style={{ padding: "12px 8px", flex: 1 }}>
          {navItems.map(item => (
            <button key={item.id} onClick={() => setPage(item.id)}
              style={{
                width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 8,
                background: page === item.id ? `${C.indigo}22` : "transparent",
                border: `1px solid ${page === item.id ? C.indigo + "44" : "transparent"}`,
                color: page === item.id ? C.indigoLight : C.textMuted,
                marginBottom: 2, cursor: "pointer", transition: "all 0.15s", textAlign: "left", fontSize: 14,
              }}>
              <span>{item.icon}</span>
              <span style={{ fontWeight: page === item.id ? 600 : 400 }}>{item.label}</span>
            </button>
          ))}
        </nav>

        <div style={{ padding: "12px 16px", borderTop: `1px solid ${C.slateBorder}` }}>
          <div style={{ color: C.text, fontSize: 13, fontWeight: 500 }}>{roleLabel}</div>
          <div style={{ color: C.textMuted, fontSize: 11, marginBottom: 8 }}>
            {role.charAt(0).toUpperCase() + role.slice(1)}
          </div>
          <button onClick={() => setRole(null)}
            style={{ color: C.textMuted, fontSize: 12, cursor: "pointer", background: "none", border: "none", padding: 0 }}
            className="hover:text-white transition-colors">
            ← Switch Role
          </button>
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, overflow: "auto", padding: "28px 32px" }}>
        {renderPage()}
      </div>
    </div>
  );
}
