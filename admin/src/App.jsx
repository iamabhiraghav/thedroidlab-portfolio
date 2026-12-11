import './App.css';

function App() {
  return (
    <div className="admin-container">
      <div className="admin-card">
        <div className="admin-logo">
          <span className="logo-icon">D</span>
          <span>THE DROID LAB</span>
        </div>

        <div className="admin-content">
          <span className="admin-label">CONTENT MANAGEMENT SYSTEM</span>

          <h1>
            Welcome to <span>Admin Panel</span>
          </h1>

          <p>
            Manage your technical articles, tutorials and insights
            from one place.
          </p>

          <div className="admin-status">
            <span className="status-dot"></span>
            Admin portal is running successfully.
          </div>
        </div>

        <div className="admin-footer">
          © 2026 The Droid Lab. All rights reserved.
        </div>
      </div>
    </div>
  );
}

export default App;