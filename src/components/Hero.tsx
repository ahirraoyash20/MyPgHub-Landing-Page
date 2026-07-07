import { User, Building2, CreditCard, Wrench, Shield, Check, AlertTriangle } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-grid">
        <div className="hero-content">
          <div className="hero-badge">
            <div className="hero-badge-dot"></div>
            <span className="hero-badge-text">v1.0.0 Live Download</span>
          </div>
          <h1 className="hero-title">
            Smart PG & Hostel<br /><span>Management</span>
          </h1>
          <p className="hero-desc">
            Automate invoicing, simplify rent payments, verify digital KYC, and track support tickets. The complete management ecosystem built for modern PG owners and tenants.
          </p>
          <div className="hero-actions">
            <a href="#download" className="btn btn-tenant">
              <User size={18} /> Tenant Portal
            </a>
            <a href="#download" className="btn btn-owner">
              <Building2 size={18} /> Owner Console
            </a>
          </div>
        </div>

        <div className="hero-visuals">
          <div className="mockup-container">
            {/* Tenant App Mockup */}
            <div className="phone-mockup tenant-mockup">
              <div className="mockup-screen">
                <div className="mockup-header">
                  <span className="mockup-header-title">MyPg Hub (Tenant)</span>
                  <div className="mockup-profile">T</div>
                </div>
                <div className="mockup-card">
                  <span className="mockup-card-label">Room 101 Dues</span>
                  <div className="mockup-card-value" style={{ color: "#f472b6" }}>₹8,500</div>
                  <span className="mockup-card-desc">Due in 5 days • Rent & WiFi</span>
                </div>
                <div className="mockup-actions">
                  <div className="mockup-action-btn">
                    <CreditCard style={{ color: "#d946ef", width: "14px", height: "14px" }} />
                    <span className="mockup-action-text">Pay Rent</span>
                  </div>
                  <div className="mockup-action-btn">
                    <Wrench style={{ color: "#d946ef", width: "14px", height: "14px" }} />
                    <span className="mockup-action-text">Support</span>
                  </div>
                  <div className="mockup-action-btn">
                    <Shield style={{ color: "#d946ef", width: "14px", height: "14px" }} />
                    <span className="mockup-action-text">Gate Pass</span>
                  </div>
                </div>
                <div className="mockup-activities">
                  <span className="mockup-card-label">Recent Activity</span>
                  <div className="mockup-activity-item">
                    <div className="mockup-activity-left">
                      <div className="mockup-activity-icon" style={{ background: "rgba(16,185,129,0.15)" }}>
                        <Check style={{ color: "#10b981", width: "10px", height: "10px" }} />
                      </div>
                      <div className="mockup-activity-info">
                        <span className="mockup-activity-name">Rent Paid</span>
                        <span className="mockup-activity-meta">June Invoice • UPI</span>
                      </div>
                    </div>
                    <span className="mockup-activity-value" style={{ color: "#10b981" }}>₹8,500</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Owner App Mockup */}
            <div className="phone-mockup owner-mockup">
              <div className="mockup-screen">
                <div className="mockup-header">
                  <span className="mockup-header-title">MyPg Owner</span>
                  <div className="mockup-profile">O</div>
                </div>
                <div className="mockup-card">
                  <span className="mockup-card-label">Monthly Collections</span>
                  <div className="mockup-card-value" style={{ color: "#34d399" }}>₹2,45,000</div>
                  <span className="mockup-card-desc">92% rent collected</span>
                </div>
                <div className="mockup-actions">
                  <div className="mockup-action-btn">
                    <Building2 style={{ color: "#10b981", width: "14px", height: "14px" }} />
                    <span className="mockup-action-text">Rooms</span>
                  </div>
                  <div className="mockup-action-btn">
                    <User style={{ color: "#10b981", width: "14px", height: "14px" }} />
                    <span className="mockup-action-text">Add User</span>
                  </div>
                  <div className="mockup-action-btn">
                    <CreditCard style={{ color: "#10b981", width: "14px", height: "14px" }} />
                    <span className="mockup-action-text">Invoices</span>
                  </div>
                </div>
                <div className="mockup-activities">
                  <span className="mockup-card-label">Open Complaints</span>
                  <div className="mockup-activity-item">
                    <div className="mockup-activity-left">
                      <div className="mockup-activity-icon" style={{ background: "rgba(239,68,68,0.15)" }}>
                        <AlertTriangle style={{ color: "#ef4444", width: "10px", height: "10px" }} />
                      </div>
                      <div className="mockup-activity-info">
                        <span className="mockup-activity-name">Room 103 Wi-Fi</span>
                        <span className="mockup-activity-meta">Raised by Rahul S.</span>
                      </div>
                    </div>
                    <span className="mockup-activity-value" style={{ color: "#ef4444", fontSize: "7px", fontWeight: "800" }}>HIGH</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
