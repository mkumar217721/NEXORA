import { useEffect, useMemo, useState } from "react";
import { apiRequest } from "../lib/api";
import { useAuth } from "../context/AuthContext";

function Attendance() {
  const { user } = useAuth();
  const [subjects, setSubjects] = useState([]);
  const [personal, setPersonal] = useState({ analytics: [], data: [] });
  const [official, setOfficial] = useState([]);
  const [timetable, setTimetable] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState("");
  const [target, setTarget] = useState(75);
  const [bunkwell, setBunkwell] = useState(null);
  const [message, setMessage] = useState("");
  const [profile, setProfile] = useState(user.academicProfile || {});

  const load = async () => {
    const [subjectResponse, personalResponse, officialResponse, timetableResponse] = await Promise.all([
      apiRequest("/attendance/subjects"),
      apiRequest("/attendance/personal"),
      apiRequest("/attendance/official"),
      apiRequest("/attendance/timetable"),
    ]);
    setSubjects(subjectResponse.data);
    setPersonal(personalResponse);
    setOfficial(officialResponse.data);
    setTimetable(timetableResponse.data);
    if (!selectedSubject && subjectResponse.data[0]) setSelectedSubject(subjectResponse.data[0]._id);
  };

  useEffect(() => { load().catch((error) => setMessage(error.message)); }, []);

  const selectedAnalytics = useMemo(
    () => personal.analytics.find((item) => item.subject._id === selectedSubject),
    [personal.analytics, selectedSubject]
  );

  const mark = async (status) => {
    try {
      await apiRequest("/attendance/personal", {
        method: "PUT",
        body: JSON.stringify({ subject: selectedSubject, lectureDate: new Date().toISOString(), status }),
      });
      setMessage("Personal attendance saved.");
      await load();
    } catch (error) { setMessage(error.message); }
  };

  const calculate = async () => {
    try {
      const response = await apiRequest(`/attendance/bunkwell/${selectedSubject}?target=${target}`);
      setBunkwell(response.data);
    } catch (error) { setMessage(error.message); }
  };

  const saveProfile = async (event) => {
    event.preventDefault();
    try {
      await apiRequest("/attendance/profile", { method: "PATCH", body: JSON.stringify(profile) });
      setMessage("Academic profile saved.");
    } catch (error) { setMessage(error.message); }
  };

  return (
    <main className="page-container attendance-page">
      <header className="dashboard-welcome">
        <div>
          <div className="hero-badge">SMART ATTENDANCE</div>
          <h1 className="section-heading">My Attendance</h1>
          <p className="section-description">Personal Tracker and Faculty Verified records stay separate.</p>
        </div>
      </header>
      {message && <p className="form-message" role="status">{message}</p>}

      <section className="attendance-toolbar content-panel">
        <label>Subject
          <select value={selectedSubject} onChange={(event) => { setSelectedSubject(event.target.value); setBunkwell(null); }}>
            <option value="">Select a subject</option>
            {subjects.map((subject) => <option value={subject._id} key={subject._id}>{subject.code} · {subject.name}</option>)}
          </select>
        </label>
        <button className="primary-btn" disabled={!selectedSubject} onClick={() => mark("present")}>Mark Present</button>
        <button className="secondary-btn" disabled={!selectedSubject} onClick={() => mark("absent")}>Mark Absent</button>
      </section>

      <section className="attendance-cards">
        <Metric title="Personal attendance" value={selectedAnalytics?.summary.percentage === null || !selectedAnalytics ? "Not Available" : `${selectedAnalytics.summary.percentage.toFixed(1)}%`} />
        <Metric title="Classes attended" value={selectedAnalytics?.summary.present ?? 0} />
        <Metric title="Classes missed" value={selectedAnalytics?.summary.absent ?? 0} />
        <Metric title="Safe bunks" value={selectedAnalytics?.summary.safeBunks ?? 0} />
      </section>

      <section className="attendance-grid">
        <div className="content-panel">
          <h3>Subject Analytics · Self-Reported</h3>
          {personal.analytics.length === 0 ? <p className="empty-state">Add a subject and mark your first class.</p> : personal.analytics.map((item) => <div className="attendance-row" key={item.subject._id}><strong>{item.subject.code} · {item.subject.name}</strong><span>{item.summary.percentage === null ? "Not Available" : `${item.summary.percentage.toFixed(1)}%`}</span><div className="progress-track"><div className="progress-fill" style={{ width: `${Math.min(100, item.summary.percentage || 0)}%` }} /></div></div>)}
        </div>
        <div className="content-panel bunkwell-panel">
          <h3>Bunkwell Calculator</h3>
          <p className="section-description">Simulate attendance against a target using actual records.</p>
          <label>Target percentage
            <input type="number" min="1" max="99.99" value={target} onChange={(event) => setTarget(event.target.value)} />
          </label>
          <button className="primary-btn" disabled={!selectedSubject} onClick={calculate}>Calculate</button>
          {bunkwell && <div className="bunkwell-result"><strong>{bunkwell.available ? `${bunkwell.summary.percentage.toFixed(1)}% current attendance` : "Not Available"}</strong><p>Safe bunks: {bunkwell.summary.safeBunks}</p><p>Classes needed to reach target: {bunkwell.summary.requiredToReachTarget}</p><p>After attending 3: {bunkwell.projections.attendThree?.toFixed(1) ?? "Not Available"}%</p><p>After missing 2: {bunkwell.projections.missTwo?.toFixed(1) ?? "Not Available"}%</p></div>}
        </div>
      </section>

      <section className="attendance-grid">
        <div className="content-panel">
          <h3>Faculty Verified Attendance</h3>
          {official.length === 0 ? <p className="empty-state">No official records yet.</p> : official.slice(0, 10).map((record) => <div className="attendance-row" key={record._id}><strong>{record.subject.name}</strong><span className={`status-badge ${record.status}`}>{record.status}</span><small>{new Date(record.sessionDate).toLocaleDateString()}</small></div>)}
        </div>
        <div className="content-panel">
          <h3>Weekly Timetable</h3>
          {timetable.length === 0 ? <p className="empty-state">No timetable entries yet.</p> : timetable.map((entry) => <div className="attendance-row" key={entry._id}><strong>{entry.day}</strong><span>{entry.subject.code} · {entry.startTime}-{entry.endTime}</span></div>)}
        </div>
      </section>

      <form className="content-panel academic-profile-form" onSubmit={saveProfile}>
        <h3>Academic Profile</h3>
        <div className="campus-form-grid">{["college", "program", "department", "branch", "academicYear", "semester", "section", "academicSession"].map((key) => <label className="campus-field" key={key}>{key}<input value={profile[key] || ""} onChange={(event) => setProfile({ ...profile, [key]: event.target.value })} /></label>)}</div>
        <button className="primary-btn" type="submit">Save academic profile</button>
      </form>
    </main>
  );
}

function Metric({ title, value }) {
  return <div className="dashboard-card"><h3>{title}</h3><div className="dashboard-card-value">{value}</div></div>;
}

export default Attendance;
