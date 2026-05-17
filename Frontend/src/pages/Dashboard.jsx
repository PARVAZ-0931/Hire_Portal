import React, {
  useEffect,
  useState,
} from 'react';

import { useAuth } from '../context/AuthContext';

import api from '../config/api';

import '../styles/Dashboard.css';

export default function Dashboard() {

  const { user } = useAuth();

  const [applications, setApplications] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    fetchApplications();

  }, []);

  const fetchApplications = async () => {

    try {

      if (user?.userType === 'candidate') {

        const res = await api.get(
          `/applications/user/${user.id}`
        );

        setApplications(res.data);
      }

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);

    }
  };

  if (loading) {
    return (
      <div className="loading">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div className="dashboard">

      <h1>
        Welcome, {user?.fullName}
      </h1>

      {user?.userType === 'candidate' ? (

        <div className="candidate-dashboard">

          <section className="dashboard-section">

            <h2>My Applications</h2>

            {applications.length === 0 ? (

              <p>
                No applications yet
              </p>

            ) : (

              <div className="applications-list">

                {applications.map((app) => (

                  <div
                    key={app._id}
                    className="application-card"
                  >

                    <h3>{app.jobId?.title}</h3>

                    <p className="company">
                      {app.jobId?.company}
                    </p>

                    <p className="status">
                      Status: {app.status}
                    </p>

                    <p className="date">
                      Applied on:{' '}
                      {new Date(
                        app.appliedAt
                      ).toLocaleDateString()}
                    </p>

                  </div>

                ))}

              </div>

            )}

          </section>

        </div>

      ) : (

        <div className="company-dashboard">

          <section className="dashboard-section">

            <h2>Company Dashboard</h2>

            <p>
              Post jobs and manage
              applications
            </p>

          </section>

        </div>

      )}
    </div>
  );
}