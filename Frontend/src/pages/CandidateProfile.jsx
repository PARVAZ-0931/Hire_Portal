import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../config/api';
import '../styles/Profile.css';

export default function CandidateProfile() {

  const { user } = useAuth();

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    phone: '',
    location: '',
    skills: '',
    experience: '',
    education: '',
  });

  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();

    setSaving(true);

    try {

      await api.put(`/users/${user.id}`, {
        ...formData,
        skills: formData.skills
          .split(',')
          .map((s) => s.trim()),
      });

      alert('Profile saved successfully');

      navigate('/dashboard');

    } catch (error) {

      console.error(error);

      alert('Error saving profile');

    } finally {

      setSaving(false);

    }
  };

  return (
    <div className="profile-container">
      <div className="profile-card">

        <h2>Complete Your Profile</h2>

        <form onSubmit={handleSave}>

          <div className="form-group">
            <label>Phone Number</label>

            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Location</label>

            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Skills</label>

            <textarea
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              placeholder="React, Node.js"
              required
            />
          </div>

          <div className="form-group">
            <label>Experience</label>

            <textarea
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Education</label>

            <textarea
              name="education"
              value={formData.education}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={saving}
          >
            {saving ? 'Saving...' : 'Save Profile'}
          </button>

        </form>
      </div>
    </div>
  );
}