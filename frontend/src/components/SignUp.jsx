import React, { useState } from 'react';
import { UserPlus, User, Mail, Lock } from 'lucide-react';
import axios from 'axios';

const API_URL = 'http://localhost:4000';
const INITIAL_FORM = { name: '', email: '', password: '' };

// Success and error message classes
const MESSAGE_SUCCESS =
  'p-4 mb-4 text-green-700 bg-green-100 rounded-lg border border-green-200';
const MESSAGE_ERROR =
  'p-4 mb-4 text-red-700 bg-red-100 rounded-lg border border-red-200';

// Input wrapper class
const INPUT_WRAPPER =
  'flex items-center border border-gray-300 rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-purple-500 focus-within:border-transparent';

const BUTTON_CLASSES =
  'w-full py-2 px-4 bg-purple-600 text-white font-medium rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer';

const SignUp = ({ onSwitchMode }) => {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: '', type: '' });
    try {
      const { data } = await axios.post(
        `${API_URL}/api/user/register`,
        formData
      );
      console.log('sign up successful', data);
      setMessage({
        text: 'Registration successful! You can now log in.',
        type: 'success',
      });
      setFormData(INITIAL_FORM);
    } catch (err) {
      console.error('SignUp error: ', err);
      setMessage({
        text:
          err.response?.data?.message ||
          'An error occurred, please try again later',
        type: 'error',
      });
    } finally {
      setLoading(false);
    }
  };

  const FIELDS = [
    { name: 'name', type: 'text', placeholder: 'Your name', icon: User },
    {
      name: 'email',
      type: 'email',
      placeholder: 'you@example.com',
      icon: Mail,
    },
    { name: 'password', type: 'password', placeholder: 'Password', icon: Lock },
  ];

  return (
    <div className="max-w-md w-full bg-white shadow-lg border border-purple-100 rounded-xl p-8 mx-auto mt-20">
      {/* Header */}
      <div className="mb-6 text-center">
        <div className="w-16 h-16 bg-gradient-to-br from-fuchsia-500 to-purple-600 rounded-full mx-auto flex items-center justify-center mb-4">
          <UserPlus className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Create Account</h2>
        <p className="text-gray-500 text-sm mt-1">
          Join TaskManager to manage your tasks
        </p>
      </div>

      {/* Message */}
      {message.text && (
        <div
          className={
            message.type === 'success' ? MESSAGE_SUCCESS : MESSAGE_ERROR
          }
        >
          {message.text}
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {FIELDS.map(({ name, type, placeholder, icon: Icon }) => (
          <div key={name} className={INPUT_WRAPPER}>
            <Icon className="text-purple-500 w-5 h-5 mr-2" />
            <input
              type={type}
              placeholder={placeholder}
              value={formData[name]}
              onChange={(e) =>
                setFormData({ ...formData, [name]: e.target.value })
              }
              className="w-full focus:outline-none text-sm text-gray-700"
              required
            />
          </div>
        ))}

        <button type="submit" className={BUTTON_CLASSES} disabled={loading}>
          {loading ? (
            'Signing up...'
          ) : (
            <>
              <UserPlus className="w-4 h-4" /> Sign Up
            </>
          )}
        </button>
      </form>

      <p className="text-center text-sm text-gray-600 mt-6">
        Already have an account?{' '}
        <button
          onClick={onSwitchMode}
          className="text-purple-600 hover:text-purple-700 hover:underline font-medium transition-colors cursor-pointer"
        >
          Login
        </button>
      </p>
    </div>
  );
};

export default SignUp;
