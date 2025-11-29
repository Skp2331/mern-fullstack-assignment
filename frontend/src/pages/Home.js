import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { formatDistanceToNow } from 'date-fns';
import { useAuth } from '../context/useAuth';
import api from '../services/api';
import Loader from '../components/Loader';
import './Home.css';

const Home = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState('');
  const [viewMode, setViewMode] = useState('card'); // 'card' or 'table'
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const response = await api.get('/items');
      setItems(response.data.data);
      setError('');
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Something went wrong';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (itemId) => {
    if (!window.confirm('Are you sure you want to delete this item?')) {
      return;
    }

    try {
      setDeletingId(itemId);
      await api.delete(`/items/${itemId}`);
      toast.success('Item deleted successfully');
      fetchItems(); // Reload the list
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Something went wrong';
      toast.error(errorMessage);
    } finally {
      setDeletingId(null);
    }
  };

  const isOwner = (item) => {
    if (!isAuthenticated || !user || !item.user) {
      return false;
    }
    // Handle both id and _id formats
    const userId = user.id || user._id;
    const itemUserId = item.user._id || item.user.id;
    return userId === itemUserId;
  };

  if (loading) {
    return (
      <div className="home-container">
        <Loader fullPage={false} message="Loading items..." />
      </div>
    );
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="home-container">
      <div className="home-header">
        <h1>All Items</h1>
        <div className="home-header-actions">
          <button
            className="view-toggle-button"
            onClick={() => setViewMode(viewMode === 'card' ? 'table' : 'card')}
          >
            {viewMode === 'card' ? 'Switch to Table View' : 'Switch to Card View'}
          </button>
          <Link to="/create-item" className="create-button">
            Create New Item
          </Link>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      {items.length === 0 ? (
        <div className="empty-state">
          <p>No items found. Create your first item!</p>
          <Link to="/create-item" className="create-button">
            Create Item
          </Link>
        </div>
      ) : viewMode === 'table' ? (
        <div className="items-table-container">
          <table className="items-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Description</th>
                <th>Created At</th>
                <th>Created By</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item._id}>
                  <td className="table-title">{item.title}</td>
                  <td className="table-description">
                    {item.description || 'No description'}
                  </td>
                  <td className="table-date">
                    {formatDate(item.createdAt)}
                  </td>
                  <td className="table-author">
                    {item.user ? item.user.name : 'Unknown'}
                  </td>
                  <td className="table-actions">
                    {isOwner(item) ? (
                      <div className="table-action-buttons">
                        <button
                          className="edit-button-small"
                          onClick={() => navigate(`/edit-item/${item._id}`)}
                          disabled={deletingId === item._id}
                          title="Edit"
                        >
                          Edit
                        </button>
                        <button
                          className="delete-button-small"
                          onClick={() => handleDelete(item._id)}
                          disabled={deletingId === item._id}
                          title="Delete"
                        >
                          {deletingId === item._id ? (
                            <>
                              <span className="loading-spinner"></span>
                              Deleting...
                            </>
                          ) : (
                            'Delete'
                          )}
                        </button>
                      </div>
                    ) : (
                      <span className="no-actions">-</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="items-grid">
          {items.map((item) => (
            <div key={item._id} className="item-card">
              <h3 className="item-title">{item.title}</h3>
              <p className="item-description">
                {item.description || 'No description'}
              </p>
              <div className="item-meta">
                <span className="item-date">
                  Created {formatDistanceToNow(new Date(item.createdAt), { addSuffix: true })}
                </span>
                {item.user && (
                  <span className="item-author">By: {item.user.name}</span>
                )}
              </div>
              {isOwner(item) && (
                <div className="item-actions">
                  <button
                    className="edit-button"
                    onClick={() => navigate(`/edit-item/${item._id}`)}
                    disabled={deletingId === item._id}
                  >
                    Edit
                  </button>
                  <button
                    className="delete-button"
                    onClick={() => handleDelete(item._id)}
                    disabled={deletingId === item._id}
                  >
                    {deletingId === item._id ? (
                      <>
                        <span className="loading-spinner"></span>
                        Deleting...
                      </>
                    ) : (
                      'Delete'
                    )}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;

