import React, { useRef, useState } from 'react';

const ProfilePopup = ({ user, onClose }) => {
  const [activeTab, setActiveTab] = useState("profile");
  const fileInputRef = useRef(null); // for hidden file input

  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    image: user.image,
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageClick = () => {
    fileInputRef.current.click(); // open file picker
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, image: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpdateProfile = () => {
    alert(`Profile Updated:\nName: ${formData.name}\nEmail: ${formData.email}`);
  };

  const handleChangePassword = () => {
    if (formData.newPassword !== formData.confirmPassword) {
      alert("New passwords do not match");
      return;
    }
    alert("Password changed successfully");
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-md p-6 max-w-md w-full border shadow-lg">
        <h2 className="text-2xl font-bold bg-teal-700 text-white py-2 px-4 rounded-t-md text-center">Profile</h2>

        {/* Tab Switcher */}
        <div className="flex justify-center mt-4 mb-6 space-x-4">
          <button
            className={`px-4 py-2 rounded ${activeTab === 'profile' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
            onClick={() => setActiveTab('profile')}
          >
            Update Profile
          </button>
          <button
            className={`px-4 py-2 rounded ${activeTab === 'password' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
            onClick={() => setActiveTab('password')}
          >
            Change Password
          </button>
        </div>

        {/* Update Profile Tab */}
        {activeTab === 'profile' && (
          <div className="space-y-4">
            <div className="text-center">
              <img
                src={formData.image}
                alt="Profile"
                onClick={handleImageClick}
                className="w-24 h-24 rounded-full mx-auto object-cover border-2 border-teal-500 cursor-pointer hover:opacity-80"
                title="Click to change image"
              />
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </div>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Name"
              className="w-full border p-2 rounded"
            />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              className="w-full border p-2 rounded"
            />

            <button
              onClick={handleUpdateProfile}
              className="bg-green-500 text-white px-4 py-2 rounded w-full"
            >
              Save Changes
            </button>
          </div>
        )}

        {/* Change Password Tab */}
        {activeTab === 'password' && (
          <div className="space-y-4">
            <input
              type="password"
              name="oldPassword"
              value={formData.oldPassword}
              onChange={handleChange}
              placeholder="Old Password"
              className="w-full border p-2 rounded"
            />
            <input
              type="password"
              name="newPassword"
              value={formData.newPassword}
              onChange={handleChange}
              placeholder="New Password"
              className="w-full border p-2 rounded"
            />
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm New Password"
              className="w-full border p-2 rounded"
            />

            <button
              onClick={handleChangePassword}
              className="bg-blue-500 text-white px-4 py-2 rounded w-full"
            >
              Update Password
            </button>
          </div>
        )}

        <div className="mt-6 text-center">
          <button onClick={onClose} className="text-gray-500 hover:text-red-600 font-medium">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePopup;
