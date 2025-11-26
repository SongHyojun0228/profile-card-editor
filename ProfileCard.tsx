import React from 'react';

interface ProfileCardProps {
  name: string;
  role: string;
  avatar?: string;
  email?: string;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ name, role, avatar, email }) => {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#F0F0F0' }}>
      <div className="bg-white rounded-lg shadow-lg p-6 max-w-sm w-full">
        <div className="flex flex-col items-center">
          <div className="w-24 h-24 rounded-full bg-gray-300 flex items-center justify-center overflow-hidden mb-4">
            {avatar ? (
              <img src={avatar} alt={name} className="w-full h-full object-cover" />
            ) : (
              <span className="text-4xl text-gray-600">
                {name.charAt(0).toUpperCase()}
              </span>
            )}
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-1">{name}</h2>
          <p className="text-gray-600 mb-4">{role}</p>

          {email && (
            <p className="text-sm text-gray-500">{email}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
