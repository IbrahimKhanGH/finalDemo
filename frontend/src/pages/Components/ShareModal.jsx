import React, { useState } from 'react';

const ShareModal = ({ isOpen, onClose, shipmentId }) => {
  const [isSharing, setIsSharing] = useState(false);
  const [email, setEmail] = useState('');
  const [copied, setCopied] = useState(false);
  const shareUrl = `https://zoomlogi.com/Tracking/Share=${shipmentId}`;

  if (!isOpen) return null;

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[9999]">
      <div className="bg-white p-5 rounded-lg w-[400px] shadow-xl">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold text-neutral-600">Share shipment</h3>
          <button onClick={onClose} className="text-neutral-600 hover:text-neutral-800">✕</button>
        </div>

        {/* Toggle Section */}
        <div className="flex gap-10 justify-between items-center w-full mb-4">
          <span className="text-sm text-neutral-600">Activate link sharing</span>
          <label className="relative inline-flex items-center cursor-pointer">
            <input 
              type="checkbox" 
              className="sr-only peer"
              checked={isSharing}
              onChange={(e) => setIsSharing(e.target.checked)}
            />
            <div className="w-11 h-6 bg-neutral-200 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-neutral-600"></div>
          </label>
        </div>

        {/* Main Content */}
        <div className="flex gap-8">
          {/* Labels */}
          <div className="flex flex-col text-sm text-neutral-600 space-y-6">
            <div>Enter email address</div>
            <div className="text-xs">Or</div>
            <div>Copy URL to share</div>
          </div>

          {/* Input Fields */}
          <div className="flex-1 space-y-4">
            {/* Email Input */}
            <div className="flex gap-2">
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email"
                className="flex-1 p-2 text-xs rounded bg-neutral-100 text-neutral-600 outline-none"
              />
              <button 
                className="px-3 py-1.5 text-xs rounded bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
              >
                Send
              </button>
            </div>

            {/* Spacer for "Or" */}
            <div className="h-6" />

            {/* URL Section */}
            <div className="flex gap-2">
              <input 
                type="text" 
                value={shareUrl} 
                readOnly 
                className="flex-1 p-2 text-xs rounded bg-neutral-100 text-neutral-600 outline-none"
              />
              <button 
                onClick={handleCopyUrl}
                className="px-3 py-1.5 text-xs rounded bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
              >
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShareModal; 