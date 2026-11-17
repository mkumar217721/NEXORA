
import { Link } from "react-router-dom";
import {
  BookOpen,
  CalendarCheck,
  ClipboardList,
  Trophy,
  BrainCircuit,
  FileText,
  Clock,
  ArrowRight,
  Bell,
} from "lucide-react";

import DashboardCard from "../components/DashboardCard";

function Dashboard() {
  const activities = [
    {
      icon: BookOpen,
      title: "Course progress updated",
      description: "Your Web Development course progress is 78%.",
      time: "Recently",
    },
    {
      icon: ClipboardList,
      title: "Assignment reminder",
      description: "Your programming assignment is pending.",
      time: "Today",
    },
    {
      icon: Trophy,
      title: "Learning milestone",
      description: "You completed your weekly learning goal.",
      time: "This week",
    },
  ];

  return (
    <div className="page-container">

      {/* WELCOME SECTION */}
      <section className="dashboard-welcome">
        <div>
          <div className="hero-badge">
            <Bell size={14} />
            Student Dashboard
          </div>

          <h1 className="section-heading">
            Welcome Back, Student!
          </h1>

          <p className="section-description">
            Here's an overview of your academic progress
            and learning activities.
          </p>
        </div>

        <Link to="/assistant" className="primary-btn">
          <BrainCircuit size={18} />
          Ask AI Assistant
        </Link>
      </section>

      {/* STATISTICS CARDS */}
      <section className="dashboard-grid">

        <DashboardCard
          title="Total Courses"
          value="06"
          note="Courses enrolled"
          icon={BookOpen}
          color="blue"
        />

        <DashboardCard
          title="Attendance"
          value="92%"
          note="Good attendance"
          icon={CalendarCheck}
          color="teal"
        />

        <DashboardCard
          title="Pending Tasks"
          value="04"
          note="Assignments remaining"
          icon={ClipboardList}
          color="orange"
        />

        <DashboardCard
          title="Performance"
          value="85%"
          note="Overall academic score"
          icon={Trophy}
          color="purple"
        />

      </section>

      {/* MAIN CONTENT */}
      <section className="dashboard-content-grid">

        {/* RECENT ACTIVITIES */}
        <div className="content-panel">
          <h3>Recent Activities</h3>

          {activities.map((activity, index) => {
            const Icon = activity.icon;

            return (
              <div className="activity-item" key={index}>
                <div className="activity-icon">
                  <Icon size={19} />
                </div>

                <div style={{ flex: 1 }}>
                  <h4>{activity.title}</h4>
                  <p>{activity.description}</p>
                </div>

                <span style={{
                  fontSize: "11px",
                  color: "#94A3B8",
                  whiteSpace: "nowrap"
                }}>
                  {activity.time}
                </span>
              </div>
            );
          })}
        </div>

        {/* QUICK ACCESS */}
        <div className="content-panel">
          <h3>Quick Access</h3>

          <Link
            to="/assistant"
            className="activity-item"
          >
            <div className="activity-icon">
              <BrainCircuit size={20} />
            </div>

            <div style={{ flex: 1 }}>
              <h4>AI Assistant</h4>
              <p>Get help with your studies</p>
            </div>

            <ArrowRight size={17} />
          </Link>

          <div className="activity-item">
            <div className="activity-icon">
              <FileText size={20} />
            </div>

            <div style={{ flex: 1 }}>
              <h4>Assignments</h4>
              <p>Track your pending tasks</p>
            </div>

            <span className="coming-soon">Soon</span>
          </div>

          <div className="activity-item">
            <div className="activity-icon">
              <Clock size={20} />
            </div>

            <div style={{ flex: 1 }}>
              <h4>Study Planner</h4>
              <p>Organize your study schedule</p>
            </div>

            <span className="coming-soon">Soon</span>
          </div>
        </div>

      </section>

      {/* LEARNING PROGRESS */}
      <section className="content-panel" style={{ marginTop: "25px" }}>
        <h3>Learning Progress</h3>

        <div style={{ marginTop: "20px" }}>
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "10px",
            fontSize: "13px"
          }}>
            <strong>Web Development</strong>
            <span>78%</span>
          </div>

          <div className="hero-stat-bar">
            <div className="hero-stat-fill" style={{ width: "78%" }} />
          </div>
        </div>

        <div style={{ marginTop: "23px" }}>
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "10px",
            fontSize: "13px"
          }}>
            <strong>Database Management</strong>
            <span>65%</span>
          </div>

          <div className="hero-stat-bar">
            <div
              className="hero-stat-fill"
              style={{
                width: "65%",
                background: "#0D9488"
              }}
            />
          </div>
        </div>

        <div style={{ marginTop: "23px" }}>
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "10px",
            fontSize: "13px"
          }}>
            <strong>Programming Fundamentals</strong>
            <span>90%</span>
          </div>

          <div className="hero-stat-bar">
            <div
              className="hero-stat-fill"
              style={{
                width: "90%",
                background: "#9333EA"
              }}
            />
          </div>
        </div>

      </section>

      <p style={{
        color: "#94A3B8",
        fontSize: "11px",
        marginTop: "22px",
        textAlign: "center"
      }}>
        Demo dashboard data. Live student records will be connected later.
      </p>

    </div>
  );
}

export default Dashboard;
