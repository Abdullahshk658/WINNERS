import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Settings,
  HelpCircle,
  Database,
  Terminal,
  Activity,
  CheckCircle,
  AlertCircle,
  Link,
  ChevronDown,
  RefreshCw,
  Copy,
  Plus
} from 'lucide-react';
import { WooCommerceCredentials, LogEntry } from '../types';

interface WooCommerceHubProps {
  isOpen: boolean;
  onClose: () => void;
  credentials: WooCommerceCredentials;
  onUpdateCredentials: (creds: WooCommerceCredentials) => void;
  logs: LogEntry[];
  onClearLogs: () => void;
  onTestConnection: () => Promise<boolean>;
  onSyncProducts: () => Promise<void>;
  loading: boolean;
}

export default function WooCommerceHub({
  isOpen,
  onClose,
  credentials,
  onUpdateCredentials,
  logs,
  onClearLogs,
  onTestConnection,
  onSyncProducts,
  loading,
}: WooCommerceHubProps) {
  if (!isOpen) return null;

  const [testResult, setTestResult] = useState<{ success: boolean; msg: string } | null>(null);
  const [testing, setTesting] = useState(false);
  const [showGuide, setShowGuide] = useState(true);

  const handleToggleMode = () => {
    onUpdateCredentials({
      ...credentials,
      isSimulated: !credentials.isSimulated,
      isConnected: !credentials.isSimulated ? false : credentials.isConnected,
    });
    setTestResult(null);
  };

  const handleTest = async () => {
    setTesting(true);
    setTestResult(null);
    try {
      const success = await onTestConnection();
      if (success) {
        setTestResult({
          success: true,
          msg: 'WooCommerce connection established! API Handshake successful. Store records synced.',
        });
      } else {
        setTestResult({
          success: false,
          msg: 'Failed to connect. Double check your API Keys, WordPress URL, and verify that your WooCommerce REST API permissions are set to Read/Write.',
        });
      }
    } catch (err: any) {
      setTestResult({
        success: false,
        msg: `Connection error: ${err.message || 'Unknown network error.'}`,
      });
    } finally {
      setTesting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs overflow-hidden">
      {/* Background overlay click closes drawer */}
      <div className="absolute inset-0 cursor-pointer" onClick={onClose} />

      {/* Slide out drawer */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'tween', duration: 0.35, ease: 'easeOut' }}
        className="relative w-full max-w-2xl bg-white h-full shadow-2xl flex flex-col justify-between overflow-hidden"
      >
        {/* Drawer Header */}
        <div className="p-6 border-b border-neutral-100 flex items-center justify-between bg-neutral-50/50">
          <div className="flex items-center space-x-2.5 text-left">
            <Settings className="h-5 w-5 text-neutral-800 animate-spin-slow" />
            <h2 className="text-sm font-bold tracking-widest text-neutral-900 uppercase">
              WooCommerce Integration Hub
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-neutral-400 hover:text-black hover:bg-neutral-50 transition-colors"
          >
            <XIcon className="h-5 w-5" />
          </button>
        </div>

        {/* Drawer Body - Scrollable Container */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8 text-left">
          {/* Mode Selector Toggle Card */}
          <div className="rounded border border-neutral-200 p-5 bg-neutral-50/50">
            <h3 className="text-xs font-bold text-neutral-900 uppercase tracking-widest mb-3 flex items-center">
              <Database className="h-4 w-4 mr-2 text-neutral-700" />
              <span>Catalog Source Mode</span>
            </h3>

            <div className="flex bg-white rounded border border-neutral-200 p-1">
              <button
                onClick={() => credentials.isSimulated && handleToggleMode()}
                className={`flex-1 text-center py-2 text-xs font-semibold uppercase tracking-wider rounded-sm transition-all ${
                  !credentials.isSimulated
                    ? 'bg-neutral-900 text-white shadow-xs'
                    : 'text-neutral-500 hover:text-black'
                }`}
              >
                Live WooCommerce API
              </button>
              <button
                onClick={() => !credentials.isSimulated && handleToggleMode()}
                className={`flex-1 text-center py-2 text-xs font-semibold uppercase tracking-wider rounded-sm transition-all ${
                  credentials.isSimulated
                    ? 'bg-neutral-900 text-white shadow-xs'
                    : 'text-neutral-500 hover:text-black'
                }`}
              >
                Simulated Store (Sandbox)
              </button>
            </div>

            <p className="text-[11px] text-neutral-500 mt-3 leading-relaxed">
              {credentials.isSimulated
                ? 'Currently running inside sandbox mode. Perfect for testing layout and styling with built-in high-quality minimalist home decor items. No WooCommerce credentials needed!'
                : 'Connect directly to your WordPress/WooCommerce site! Our server acts as a CORS-bypassing proxy, using HTTPS Basic Auth to pull live products and category filters, and send orders securely.'}
            </p>
          </div>

          {/* Configuration Inputs (Conditionally styled if disabled) */}
          <div className={`space-y-4 ${credentials.isSimulated ? 'opacity-40 pointer-events-none' : ''}`}>
            <h3 className="text-xs font-bold text-neutral-900 uppercase tracking-widest flex items-center pb-2 border-b border-neutral-100">
              <Link className="h-4 w-4 mr-2" />
              <span>WordPress / WooCommerce Credentials</span>
            </h3>

            <div className="space-y-3">
              <div>
                <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest block mb-1">
                  WordPress Website URL
                </label>
                <input
                  type="url"
                  placeholder="e.g. https://my-woocommerce-store.com"
                  value={credentials.url}
                  onChange={(e) => onUpdateCredentials({ ...credentials, url: e.target.value })}
                  className="w-full text-xs bg-neutral-50 border border-neutral-200 rounded-sm py-2 px-3 focus:outline-none focus:ring-1 focus:ring-neutral-900"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest block mb-1">
                    Consumer Key (ck_...)
                  </label>
                  <input
                    type="text"
                    placeholder="ck_abc123..."
                    value={credentials.consumerKey}
                    onChange={(e) => onUpdateCredentials({ ...credentials, consumerKey: e.target.value })}
                    className="w-full text-xs bg-neutral-50 border border-neutral-200 rounded-sm py-2 px-3 focus:outline-none focus:ring-1 focus:ring-neutral-900 font-mono"
                  />
                </div>
                <div>
                  <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest block mb-1">
                    Consumer Secret (cs_...)
                  </label>
                  <input
                    type="password"
                    placeholder="cs_xyz456..."
                    value={credentials.consumerSecret}
                    onChange={(e) => onUpdateCredentials({ ...credentials, consumerSecret: e.target.value })}
                    className="w-full text-xs bg-neutral-50 border border-neutral-200 rounded-sm py-2 px-3 focus:outline-none focus:ring-1 focus:ring-neutral-900 font-mono"
                  />
                </div>
              </div>
            </div>

            {/* Connection Test & Products Sync CTAs */}
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                disabled={testing || !credentials.url || !credentials.consumerKey || !credentials.consumerSecret}
                onClick={handleTest}
                className="flex-1 flex items-center justify-center space-x-2 bg-neutral-900 hover:bg-black text-white text-[10px] font-bold tracking-widest uppercase py-3 px-4 rounded-sm transition-colors disabled:opacity-40"
              >
                {testing ? (
                  <>
                    <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                    <span>Testing handshake...</span>
                  </>
                ) : (
                  <>
                    <Activity className="h-3.5 w-3.5" />
                    <span>Test Handshake</span>
                  </>
                )}
              </button>

              <button
                disabled={loading || !credentials.isConnected}
                onClick={onSyncProducts}
                className="flex-1 flex items-center justify-center space-x-2 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 border border-neutral-200 text-[10px] font-bold tracking-widest uppercase py-3 px-4 rounded-sm transition-colors disabled:opacity-40"
              >
                {loading ? (
                  <>
                    <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                    <span>Syncing Catalog...</span>
                  </>
                ) : (
                  <>
                    <RefreshCw className="h-3.5 w-3.5" />
                    <span>Sync Live Catalog</span>
                  </>
                )}
              </button>
            </div>

            {/* Test result status output */}
            {testResult && (
              <div
                className={`p-4 rounded-sm text-xs flex items-start space-x-2.5 border ${
                  testResult.success
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : 'bg-red-50 border-red-200 text-red-900'
                }`}
              >
                {testResult.success ? (
                  <CheckCircle className="h-4.5 w-4.5 shrink-0 text-emerald-600 mt-0.5" />
                ) : (
                  <AlertCircle className="h-4.5 w-4.5 shrink-0 text-red-600 mt-0.5" />
                )}
                <span>{testResult.msg}</span>
              </div>
            )}
          </div>

          {/* WooCommerce Setup Instruction Guide */}
          <div className="rounded border border-neutral-100">
            <button
              onClick={() => setShowGuide(!showGuide)}
              className="w-full flex items-center justify-between p-4 bg-neutral-50/50 hover:bg-neutral-50 transition-colors"
            >
              <h4 className="text-xs font-bold text-neutral-900 uppercase tracking-widest flex items-center">
                <HelpCircle className="h-4 w-4 mr-2 text-neutral-500" />
                <span>How to Get WooCommerce REST API Keys</span>
              </h4>
              <ChevronDown
                className={`h-4 w-4 text-neutral-400 transition-transform ${showGuide ? 'rotate-180' : ''}`}
              />
            </button>

            {showGuide && (
              <div className="p-5 border-t border-neutral-100 text-xs text-neutral-600 space-y-3.5 leading-relaxed bg-white">
                <p>
                  To sync this WINNERS storefront with your live store, you need to generate WooCommerce API Keys in your WordPress admin area:
                </p>
                <ol className="list-decimal pl-5 space-y-2.5">
                  <li>
                    Log in to your <strong>WordPress Dashboard</strong> (e.g. <code>https://my-site.com/wp-admin</code>).
                  </li>
                  <li>
                    Go to <strong>WooCommerce</strong> &rarr; <strong>Settings</strong> &rarr; <strong>Advanced</strong>.
                  </li>
                  <li>
                    Select the <strong>REST API</strong> tab and click <strong>Add Key</strong>.
                  </li>
                  <li>
                    Provide a description (e.g., <em>WINNERS Front</em>), set Permissions to <strong>Read/Write</strong> (required for placing orders), and click <strong>Generate API Key</strong>.
                  </li>
                  <li>
                    Copy your <strong>Consumer Key</strong> (starts with <code>ck_</code>) and <strong>Consumer Secret</strong> (starts with <code>cs_</code>) and paste them into the configuration panel above.
                  </li>
                </ol>
                <p className="bg-neutral-50 p-2.5 border border-neutral-200/50 rounded-sm text-[11px] text-neutral-500">
                  ⚠️ <strong>CORS Disclaimer:</strong> Browser domains block direct WooCommerce queries because of security standards. Our fullstack server automatically acts as a CORS-free secure middleman to let the integrations work seamlessly.
                </p>
              </div>
            )}
          </div>

          {/* Interactive API Sync Console Logger */}
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-neutral-100">
              <h3 className="text-xs font-bold text-neutral-900 uppercase tracking-widest flex items-center">
                <Terminal className="h-4 w-4 mr-2" />
                <span>REST API Sync Console</span>
              </h3>
              {logs.length > 0 && (
                <button
                  onClick={onClearLogs}
                  className="text-[9px] font-bold text-red-600 uppercase hover:underline"
                >
                  Clear Terminal
                </button>
              )}
            </div>

            <div className="bg-neutral-950 rounded-sm p-4 h-64 overflow-y-auto font-mono text-[10px] text-neutral-300 space-y-2.5 shadow-inner border border-neutral-800">
              {logs.length > 0 ? (
                logs.map((log) => (
                  <div key={log.id} className="border-b border-neutral-900 pb-2.5">
                    <div className="flex items-center justify-between text-[9px]">
                      <span className="text-neutral-500 font-sans">{log.timestamp}</span>
                      <span
                        className={`font-semibold px-1 rounded-sm uppercase tracking-wider ${
                          log.status >= 200 && log.status < 300
                            ? 'bg-emerald-950 text-emerald-400'
                            : log.status === 100
                            ? 'bg-amber-950 text-amber-400'
                            : 'bg-red-950 text-red-400'
                        }`}
                      >
                        {log.status === 100 ? 'PENDING' : `STATUS: ${log.status}`}
                      </span>
                    </div>

                    <div className="mt-1 flex items-center space-x-1.5 font-bold">
                      <span
                        className={`px-1 rounded-xs uppercase text-[8px] ${
                          log.method === 'POST' ? 'bg-amber-900/40 text-amber-300' : 'bg-emerald-900/40 text-emerald-300'
                        }`}
                      >
                        {log.method}
                      </span>
                      <span className="text-white truncate">{log.endpoint}</span>
                    </div>

                    {log.payload && (
                      <div className="mt-1.5 max-h-24 overflow-y-auto rounded bg-neutral-900/60 p-2 text-neutral-400 text-[9px] whitespace-pre-wrap select-all">
                        <span className="text-neutral-500 block uppercase text-[8px] tracking-wider mb-0.5">Payload:</span>
                        {log.payload}
                      </div>
                    )}

                    {log.response && (
                      <div className="mt-1.5 max-h-32 overflow-y-auto rounded bg-neutral-900/30 p-2 text-emerald-500/85 text-[9px] whitespace-pre-wrap select-all">
                        <span className="text-neutral-500 block uppercase text-[8px] tracking-wider mb-0.5">Response JSON:</span>
                        {log.response}
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div className="h-full flex items-center justify-center text-neutral-500 italic">
                  <span>Sync console idle. Place orders, test connections, or query products to stream live JSON logs here.</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Drawer Footer Status */}
        <div className="p-6 border-t border-neutral-100 bg-neutral-50 flex items-center justify-between">
          <span className="text-[10px] font-mono uppercase text-neutral-400">
            Node status: {credentials.isSimulated ? 'Sandbox' : credentials.isConnected ? 'Connected' : 'Unregistered'}
          </span>
          <button
            onClick={onClose}
            className="bg-neutral-950 hover:bg-black text-white text-[10px] font-bold tracking-widest uppercase px-6 py-2.5 rounded-sm transition-colors"
          >
            Close Panel
          </button>
        </div>
      </motion.div>
    </div>
  );
}

// Inline fallback Close X Icon
function XIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}
