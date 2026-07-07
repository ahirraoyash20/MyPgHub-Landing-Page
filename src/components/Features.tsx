import { useState } from "react";
import { CreditCard, Wrench, ShieldCheck, BarChart3, Bed, Megaphone } from "lucide-react";

export default function Features() {
  const [activeTab, setActiveTab] = useState<"tenant" | "owner">("tenant");

  return (
    <section className="features-section" id="features">
      <div className="section-header">
        <span className="section-subtitle">Features Overview</span>
        <h2 className="section-title">Designed for Seamless Operations</h2>
      </div>

      <div className="tabs-wrapper">
        <div className="tab-selector">
          <button 
            className={`tab-btn ${activeTab === "tenant" ? "active tenant-tab" : ""}`}
            onClick={() => setActiveTab("tenant")}
          >
            For Tenants
          </button>
          <button 
            className={`tab-btn ${activeTab === "owner" ? "active owner-tab" : ""}`}
            onClick={() => setActiveTab("owner")}
          >
            For PG Owners
          </button>
        </div>
      </div>

      {/* Tenant Features Content */}
      <div className={`tab-content ${activeTab === "tenant" ? "active" : ""}`}>
        <div className="features-grid">
          <div className="feature-card tenant-card">
            <div className="feature-icon-box tenant-icon-box">
              <CreditCard size={28} style={{ color: "#d946ef" }} />
            </div>
            <h3 className="feature-title">Instant UPI Payments</h3>
            <p className="feature-desc">Receive notifications of monthly dues and make secure payments directly via UPI without entering manual receipt records.</p>
          </div>
          <div className="feature-card tenant-card">
            <div className="feature-icon-box tenant-icon-box">
              <Wrench size={28} style={{ color: "#d946ef" }} />
            </div>
            <h3 className="feature-title">Digital Support Tickets</h3>
            <p className="feature-desc">Raise maintenance issues for cleaning, plumbing, or WiFi instantly. Track progress from open to resolved in real-time.</p>
          </div>
          <div className="feature-card tenant-card">
            <div className="feature-icon-box tenant-icon-box">
              <ShieldCheck size={28} style={{ color: "#d946ef" }} />
            </div>
            <h3 className="feature-title">Gate Pass Requests</h3>
            <p className="feature-desc">Generate gate entry passes for guests, late entry, or overnight stays, and showcase security approvals via secure QR codes.</p>
          </div>
        </div>
      </div>

      {/* Owner Features Content */}
      <div className={`tab-content ${activeTab === "owner" ? "active" : ""}`}>
        <div className="features-grid">
          <div className="feature-card owner-card">
            <div className="feature-icon-box owner-icon-box">
              <BarChart3 size={28} style={{ color: "#10b981" }} />
            </div>
            <h3 className="feature-title">Automated Rent Roll</h3>
            <p className="feature-desc">Auto-generate invoices on specified dates, track pending payments, send payment reminders, and record collections instantly.</p>
          </div>
          <div className="feature-card owner-card">
            <div className="feature-icon-box owner-icon-box">
              <Bed size={28} style={{ color: "#10b981" }} />
            </div>
            <h3 className="feature-title">Bed & Room Allocator</h3>
            <p className="feature-desc">Map the entire hostel layout. Allocate beds to new tenants, view occupancy analytics, and manage roommates details.</p>
          </div>
          <div className="feature-card owner-card">
            <div className="feature-icon-box owner-icon-box">
              <Megaphone size={28} style={{ color: "#10b981" }} />
            </div>
            <h3 className="feature-title">Property Broadcasts</h3>
            <p className="feature-desc">Broadcast emergency announcements, maintenance warnings, or holiday notifications targeting select rooms, roles, or the entire property.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
