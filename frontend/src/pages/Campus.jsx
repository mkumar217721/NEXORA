import { useEffect, useState } from "react";
import { apiRequest } from "../lib/api";
import { useAuth } from "../context/AuthContext";

function Campus() {
  const { user } = useAuth();
  const [data, setData] = useState({ attendance: [], resources: [], assignments: [], announcements: [], printOrders: [], hackathons: [], partners: [] });
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({ title: "", description: "", subject: "", semester: "1", url: "", fileUrl: "", skills: "", interests: "", subjects: "", name: "" });

  const loadData = async () => {
    const requests = [
      ["attendance", "/campus/attendance"],
      ["resources", "/campus/resources"],
      ["assignments", "/campus/assignments"],
      ["announcements", "/campus/announcements"],
      ["printOrders", "/campus/print-orders"],
      ["hackathons", "/campus/hackathons"],
    ];
    const entries = await Promise.all(requests.map(async ([key, path]) => [key, (await apiRequest(path)).data]));
    if (user.role === "student") {
      entries.push(["partners", (await apiRequest("/campus/study-partners")).data]);
    }
    setData(Object.fromEntries(entries));
  };

  useEffect(() => {
    loadData().catch((error) => setMessage(error.message));
  }, []);

  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  const submit = async (path, body, method = "POST") => {
    try {
      await apiRequest(path, { method, body: JSON.stringify(body) });
      setMessage("Saved successfully.");
      await loadData();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const arrayValue = (value) => value.split(",").map((item) => item.trim()).filter(Boolean);

  return (
    <main className="page-container campus-page">
      <div className="dashboard-welcome">
        <div>
          <div className="hero-badge">REAL CAMPUS WORKSPACE</div>
          <h1 className="section-heading">Campus Services</h1>
          <p className="section-description">Persistent records from MongoDB for your {user.role} account.</p>
        </div>
      </div>
      {message && <p className="form-message" role="status">{message}</p>}

      <section className="campus-grid">
        <DataPanel title="Announcements" items={data.announcements} render={(item) => <><strong>{item.title}</strong><p>{item.body}</p></>} />
        <DataPanel title="Academic resources" items={data.resources} render={(item) => <><strong>{item.title}</strong><p>{item.subject} · {item.category} · <a href={item.url} target="_blank" rel="noreferrer">Open resource</a></p></>} />
        <DataPanel title="Assignments" items={data.assignments} render={(item) => <><strong>{item.title}</strong><p>{item.subject} · Due {new Date(item.dueDate).toLocaleDateString()}</p>{user.role === "student" && <button className="secondary-btn" onClick={() => submit(`/campus/assignments/${item._id}/submissions`, { url: form.url })}>Submit current link</button>}</>} />
        <DataPanel title="Attendance" items={data.attendance} render={(item) => <><strong>{item.subject}</strong><p>{new Date(item.sessionDate).toLocaleDateString()} · {item.status}</p></>} />
        <DataPanel title="Hackathons" items={data.hackathons} render={(item) => <><strong>{item.title}</strong><p>Deadline {new Date(item.deadline).toLocaleDateString()} · {item.teams.length} team(s)</p>{user.role === "student" && <button className="secondary-btn" onClick={() => submit(`/campus/hackathons/${item._id}/teams`, { name: form.name || `${user.name}'s team` })}>Create team</button>}</>} />
        {user.role === "student" && <DataPanel title="Study partners" items={data.partners} render={(item) => <><strong>{item.user.name}</strong><p>Match score: {item.matchScore}</p></>} />}
        <DataPanel title="Printing orders" items={data.printOrders} render={(item) => <><strong>{item.status}</strong><p>{item.fileUrl} · Estimated ₹{item.estimatedPrice}</p></>} />
      </section>

      <section className="content-panel campus-form-panel">
        <h3>Create or update campus data</h3>
        <div className="campus-form-grid">
          {user.role === "student" && <FormFields form={form} update={update} fields={["fileUrl", "name", "skills", "interests", "subjects"]} />}
          {user.role !== "student" && <FormFields form={form} update={update} fields={["title", "description", "subject", "semester", "url"]} />}
        </div>
        <div className="campus-actions">
          {user.role === "student" && <>
            <button className="primary-btn" onClick={() => submit("/campus/study-profile", { skills: arrayValue(form.skills), interests: arrayValue(form.interests), subjects: arrayValue(form.subjects) }, "PUT")}>Save study profile</button>
            <button className="primary-btn" onClick={() => submit("/campus/print-orders", { fileUrl: form.fileUrl, copies: 1, color: false, duplex: false, binding: "none" })}>Place print order</button>
          </>}
          {user.role !== "student" && <>
            <button className="primary-btn" onClick={() => submit("/campus/resources", { title: form.title, subject: form.subject, semester: form.semester, url: form.url, category: "notes" })}>Publish resource</button>
            <button className="primary-btn" onClick={() => submit("/campus/announcements", { title: form.title, body: form.description, category: "notice" })}>Publish announcement</button>
          </>}
        </div>
      </section>
    </main>
  );
}

function DataPanel({ title, items, render }) {
  return <div className="content-panel"><h3>{title}</h3>{items.length === 0 ? <p className="empty-state">No records yet.</p> : items.slice(0, 8).map((item) => <div className="campus-item" key={item._id}>{render(item)}</div>)}</div>;
}

function FormFields({ form, update, fields }) {
  return fields.map((field) => <label className="campus-field" key={field}>{field.replace(/^[a-z]/, (letter) => letter.toUpperCase())}<input name={field} value={form[field]} onChange={update} placeholder={field === "skills" ? "React, Python, Design" : ""} /></label>);
}

export default Campus;
