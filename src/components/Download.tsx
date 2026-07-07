import { User, Building2, Download as DownloadIcon } from "lucide-react";

export default function Download() {
  return (
    <section className="download-section" id="download">
      <div className="section-header">
        <span className="section-subtitle">Download Center</span>
        <h2 className="section-title">Get Started with MyPg Hub</h2>
      </div>

      <div className="download-grid">
        {/* Tenant Card */}
        <div className="download-card tenant-dl-card">
          <div className="dl-card-header">
            <span className="dl-badge tenant-dl-badge">For Roommates</span>
            <div className="dl-card-icon">
              <User size={24} style={{ color: "#d946ef" }} />
            </div>
          </div>
          <div>
            <h3 className="dl-card-title">Tenant App</h3>
            <p className="dl-card-desc">Pay rent, view your roommate profile, report maintenance items, sign digital lease contracts, and generate digital gate passes.</p>
          </div>
          <div className="dl-action-row">
            <a href="https://expo.dev/accounts/ahirraoyash20/projects/myPgHub-tenant-Application/builds/b6daed55-16e6-4199-9393-d881ed32ea01" className="dl-button tenant-dl-btn" id="btn-dl-tenant" download>
              <DownloadIcon size={18} /> Download APK
            </a>
            <div className="qr-code-box">
              {/* Mock QR code SVG */}
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7" />
                <rect x="14" y="3" width="7" height="7" />
                <rect x="3" y="14" width="7" height="7" />
                <rect x="14" y="14" width="3" height="3" />
                <rect x="18" y="18" width="3" height="3" />
                <rect x="14" y="18" width="2" height="2" />
                <rect x="18" y="14" width="2" height="2" />
              </svg>
              <span className="qr-label">Scan to Install</span>
            </div>
          </div>
        </div>

        {/* Owner Card */}
        <div className="download-card owner-dl-card">
          <div className="dl-card-header">
            <span className="dl-badge owner-dl-badge">For Landlords</span>
            <div className="dl-card-icon">
              <Building2 size={24} style={{ color: "#10b981" }} />
            </div>
          </div>
          <div>
            <h3 className="dl-card-title">Owner App</h3>
            <p className="dl-card-desc">Complete admin access. Monitor collections, map hostel layout capacity, manage onboarding, assign tasks to managers, and run KYC reports.</p>
          </div>
          <div className="dl-action-row">
            <a href="../myPgHub-Owner-Application/build-preview.apk" className="dl-button owner-dl-btn" id="btn-dl-owner" download>
              <DownloadIcon size={18} /> Download APK
            </a>
            <div className="qr-code-box">
              {/* Mock QR code SVG */}
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7" />
                <rect x="14" y="3" width="7" height="7" />
                <rect x="3" y="14" width="7" height="7" />
                <rect x="14" y="14" width="3" height="3" />
                <rect x="18" y="18" width="3" height="3" />
                <rect x="14" y="18" width="2" height="2" />
                <rect x="18" y="14" width="2" height="2" />
              </svg>
              <span className="qr-label">Scan to Install</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
