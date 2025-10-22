import React, { useState } from 'react';
import { LineraClient } from '../services/lineraClient';
import type { LineraClientConfig } from '../services/lineraClient';

interface LineraConfigProps {
  onConfigChange: (client: LineraClient) => void;
}

export const LineraConfig: React.FC<LineraConfigProps> = ({ onConfigChange }) => {
  const [baseUrl, setBaseUrl] = useState('http://localhost:8080');
  const [chainId, setChainId] = useState('cb91a57b50c7ac7f6e11ac5f10099e0f861b3af9981bbbeea982d7e8cb2e2b3f');
  const [applicationId, setApplicationId] = useState('6a57ce7caec7ae91d7de37682e38381b17a8da56edce0c6ca50f066dd8e65020');
  const [isConnected, setIsConnected] = useState(false);

  const handleConnect = () => {
    const config: LineraClientConfig = {
      baseUrl,
      chainId,
      applicationId
    };
    
    const client = new LineraClient(config);
    onConfigChange(client);
    setIsConnected(true);
  };

  const handleDisconnect = () => {
    setIsConnected(false);
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="card animate-fade-in">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Linera Configuration</h2>
          <div className="flex items-center space-x-2">
            <div className={`status-indicator ${isConnected ? 'status-connected' : 'status-disconnected'}`}></div>
            <span className="text-sm font-medium text-gray-600">
              {isConnected ? 'Connected' : 'Disconnected'}
            </span>
          </div>
        </div>
        
        <div className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="baseUrl" className="block text-sm font-medium text-gray-700">
              Base URL
            </label>
            <input
              id="baseUrl"
              type="text"
              value={baseUrl}
              onChange={(e) => setBaseUrl(e.target.value)}
              placeholder="http://localhost:8080"
              disabled={isConnected}
              className="input-field"
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="chainId" className="block text-sm font-medium text-gray-700">
              Chain ID
            </label>
            <input
              id="chainId"
              type="text"
              value={chainId}
              onChange={(e) => setChainId(e.target.value)}
              placeholder="Your chain ID"
              disabled={isConnected}
              className="input-field font-mono text-sm"
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="applicationId" className="block text-sm font-medium text-gray-700">
              Application ID
            </label>
            <input
              id="applicationId"
              type="text"
              value={applicationId}
              onChange={(e) => setApplicationId(e.target.value)}
              placeholder="Your application ID"
              disabled={isConnected}
              className="input-field font-mono text-sm"
            />
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            {!isConnected ? (
              <button 
                onClick={handleConnect} 
                className="btn-primary flex-1 sm:flex-none sm:w-auto"
              >
                <span className="flex items-center justify-center">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Connect to Linera
                </span>
              </button>
            ) : (
              <button 
                onClick={handleDisconnect} 
                className="btn-secondary flex-1 sm:flex-none sm:w-auto"
              >
                <span className="flex items-center justify-center">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  Disconnect
                </span>
              </button>
            )}
          </div>
        </div>
        
        {isConnected && (
          <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center">
              <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-green-800 font-medium">Successfully connected to Linera</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
