import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import '../styles/JobDetail.css';

export default function JobDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    fetchJob();
  }, [id]);

  const fetchJob = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/jobs/${id}`);
      setJob(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching job:', error);
      setLoading(false);
    }
  };

  const handleApply = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    setApplying(true);
    try {
      await axios.post('http://localhost:5000/api/applications', {
        jobId: id,
        userId: user.uid,
        userEmail: user.email,
      });
      alert('Application submitted successfully!');
      navigate('/applications');
    } catch (error) {
      alert('Error submitting application');
      console.error(error);
    } finally {
      setApplying(false);
    }
  };

  if (loading) return <div className="loading">Loading job details...</div>;

  if (!job) return <div className="error">Job not found</div>;

  return (
    <div className="job-detail-container">
      <button className="back-btn" onClick={() => navigate('/jobs')}>
        ← Back to Jobs
      </button>

      <div className="job-detail">
        <header className="job-header">
          <h1>{job.title}</h1>
          <p className="company">{job.company}</p>
          <div className="job-meta">
            <span className="type">{job.type}</span>
            <span className="location">📍 {job.location}</span>
            <span className="salary">💰 {job.salary}</span>
          </div>
        </header>

        <div className="job-content">
          <section className="section">
            <h2>About the Job</h2>
            <p>{job.description}</p>
          </section>

          <section className="section">
            <h2>Requirements</h2>
            <ul>
              {job.requirements?.map((req, idx) => (
                <li key={idx}>{req}</li>
              )) || <li>No specific requirements listed</li>}
            </ul>
          </section>

          <section className="section">
            <h2>About {job.company}</h2>
            <p>{job.companyDescription}</p>
          </section>
        </div>

        <div className="apply-section">
          <button
            className="btn btn-primary"
            onClick={handleApply}
            disabled={applying}
          >
            {applying ? 'Applying...' : 'Apply Now'}
          </button>
        </div>
      </div>
    </div>
  );
}
