import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import '../styles/Applications.css';

export default function Applications() {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchApplications();
    }
  }, [user]);

  const fetchApplications = async () => {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/applications/user/${user.uid}`
      );
      setApplications(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching applications:', error);
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading applications...</div>;

  return (
    <div className="applications-container">
      <h1>My Applications</h1>
      
      {applications.length === 0 ? (
        <div className="empty-state">
          <p>You haven't applied to any jobs yet.</p>
          <a href="/jobs" className="btn btn-primary">Browse Jobs</a>
        </div>
      ) : (
        <div className="applications-grid">
          {applications.map((app) => (
            <div key={app.id} className="application-card">
              <div className="card-header">
                <h3>{app.jobTitle}</h3>
                <span className={`status status-${app.status}`}>
                  {app.status}
                </span>
              </div>
              <p className="company">{app.companyName}</p>
              <p className="location">📍 {app.location}</p>
              <div className="card-footer">
                <small>Applied: {new Date(app.appliedAt).toLocaleDateString()}</small>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
