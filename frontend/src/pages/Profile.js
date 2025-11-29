import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/useAuth';
import api from '../services/api';
import { toast } from 'react-toastify';
import Loader from '../components/Loader';
import './Profile.css';

const Profile = () => {
  const { user } = useAuth();
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await api.get('/auth/me');
      setProfileData(response.data.data.user);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="profile-container">
        <Loader fullPage={false} message="Loading profile..." />
      </div>
    );
  }

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h2>Profile</h2>
        {profileData && (
          <div className="profile-info">
            <div className="profile-field">
              <label>Name</label>
              <div className="profile-value">{profileData.name || 'N/A'}</div>
            </div>
            <div className="profile-field">
              <label>Email</label>
              <div className="profile-value">{profileData.email || 'N/A'}</div>
            </div>
            <div className="profile-field">
              <label>Date of Birth</label>
              <div className="profile-value">{formatDate(profileData.dob)}</div>
            </div>
            <div className="profile-field">
              <label>Account Created</label>
              <div className="profile-value">{formatDate(profileData.createdAt)}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;

