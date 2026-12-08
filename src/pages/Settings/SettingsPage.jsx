import { useState } from 'react';
import { User, Bell, LayoutDashboard, Map, Moon, Sun, Save, Check } from 'lucide-react';
import PageHeader from '../../components/ui/PageHeader';
import { useAuth } from '../../contexts/AuthContext';
import { clsx } from 'clsx';

export default function SettingsPage() {
  const { user } = useAuth();
  const [saved, setSaved] = useState('');
  const [tab, setTab] = useState('profile');
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    role: user?.role || '',
    municipality: user?.municipality || '',
    notifHotspot: true,
    notifBin: true,
    notifRoute: false,
    notifSchedule: true,
    notifEmail: true,
    dashboardLayout: 'default',
    mapDefault: 'satellite',
    language: 'en',
    darkMode: document.documentElement.classList.contains('dark'),
  });

  const handleSave = (section) => {
    setSaved(section);
    setTimeout(() => setSaved(''), 2200);
  };

  const toggleDark = () => {
    const newVal = !form.darkMode;
    setForm(f => ({ ...f, darkMode: newVal }));
    document.documentElement.classList.toggle('dark', newVal);
    try { localStorage.setItem('wm_dark', newVal); } catch {}
  };

  const TABS = [
    { key: 'profile',       label: 'Profile',              icon: User          },
    { key: 'notifications', label: 'Notifications',        icon: Bell          },
    { key: 'dashboard',     label: 'Dashboard Preferences',icon: LayoutDashboard},
    { key: 'map',           label: 'Map Preferences',      icon: Map           },
    { key: 'theme',         label: 'Theme',                icon: Moon          },
  ];

  return (
    <div className="space-y-5">
      <PageHeader title="Settings" subtitle="Manage your account and system preferences" />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Sidebar tabs */}
        <div className="card p-2">
          {TABS.map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={clsx(
                'flex items-center gap-2.5 w-full px-3 py-2.5 rounded-lg text-sm font-medium mb-0.5 text-left transition-colors',
                tab === t.key
                  ? 'bg-primary-800 text-white'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700'
              )}
            >
              <t.icon size={15} className="shrink-0" />
              {t.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="lg:col-span-3 card p-6">
          {tab === 'profile' && (
            <div className="space-y-4">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Profile Settings</h2>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 bg-primary-700 rounded-full flex items-center justify-center text-white text-xl font-bold">
                  {form.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{form.name}</p>
                  <p className="text-xs text-slate-400">{form.role}</p>
                </div>
              </div>
              {[
                { key: 'name',         label: 'Full Name'         },
                { key: 'email',        label: 'Email Address',   type: 'email' },
                { key: 'role',         label: 'Role / Designation'},
                { key: 'municipality', label: 'Municipality'      },
              ].map(f => (
                <div key={f.key}>
                  <label className="text-xs font-medium text-slate-600 dark:text-slate-400 mb-1 block">{f.label}</label>
                  <input
                    type={f.type || 'text'}
                    value={form[f.key]}
                    onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                    className="input"
                  />
                </div>
              ))}
              <button onClick={() => handleSave('profile')} className="btn-primary text-sm">
                {saved === 'profile' ? <><Check size={14} /> Saved!</> : <><Save size={14} /> Save Changes</>}
              </button>
            </div>
          )}

          {tab === 'notifications' && (
            <div className="space-y-4">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Notification Preferences</h2>
              {[
                { key: 'notifHotspot',  label: 'Hotspot Risk Alerts',         desc: 'Notify when new high-risk hotspots are detected' },
                { key: 'notifBin',      label: 'Bin Overflow Alerts',          desc: 'Notify when bins exceed 85% capacity'          },
                { key: 'notifRoute',    label: 'Route Delay Notifications',    desc: 'Notify when truck routes are significantly delayed' },
                { key: 'notifSchedule', label: 'Schedule Change Alerts',       desc: 'Notify when adaptive schedule updates are generated' },
                { key: 'notifEmail',    label: 'Email Notifications',          desc: 'Send daily summary emails to registered email' },
              ].map(n => (
                <div key={n.key} className="flex items-center justify-between py-3 border-b border-slate-100 dark:border-slate-700 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{n.label}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{n.desc}</p>
                  </div>
                  <button
                    onClick={() => setForm(f => ({ ...f, [n.key]: !f[n.key] }))}
                    className={clsx(
                      'relative w-10 h-5 rounded-full transition-colors shrink-0',
                      form[n.key] ? 'bg-primary-600' : 'bg-slate-300 dark:bg-slate-600'
                    )}
                  >
                    <span className={clsx(
                      'absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform',
                      form[n.key] ? 'translate-x-5' : 'translate-x-0.5'
                    )} />
                  </button>
                </div>
              ))}
              <button onClick={() => handleSave('notifications')} className="btn-primary text-sm">
                {saved === 'notifications' ? <><Check size={14} /> Saved!</> : <><Save size={14} /> Save Preferences</>}
              </button>
            </div>
          )}

          {tab === 'dashboard' && (
            <div className="space-y-4">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Dashboard Preferences</h2>
              <div>
                <label className="text-xs font-medium text-slate-600 dark:text-slate-400 mb-1 block">Default Layout</label>
                <select value={form.dashboardLayout} onChange={e => setForm(f => ({ ...f, dashboardLayout: e.target.value }))} className="select w-full text-sm">
                  <option value="default">Default (KPIs + Charts + Map)</option>
                  <option value="compact">Compact (KPIs only)</option>
                  <option value="map-first">Map First</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-600 dark:text-slate-400 mb-1 block">Data Refresh Interval</label>
                <select className="select w-full text-sm">
                  <option>Every 30 seconds (Demo: static)</option>
                  <option>Every 1 minute</option>
                  <option>Every 5 minutes</option>
                  <option>Manual only</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-600 dark:text-slate-400 mb-1 block">Language</label>
                <select value={form.language} onChange={e => setForm(f => ({ ...f, language: e.target.value }))} className="select w-full text-sm">
                  <option value="en">English</option>
                  <option value="ta">Tamil (தமிழ்)</option>
                </select>
              </div>
              <button onClick={() => handleSave('dashboard')} className="btn-primary text-sm">
                {saved === 'dashboard' ? <><Check size={14} /> Saved!</> : <><Save size={14} /> Save Preferences</>}
              </button>
            </div>
          )}

          {tab === 'map' && (
            <div className="space-y-4">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Map Preferences</h2>
              <div>
                <label className="text-xs font-medium text-slate-600 dark:text-slate-400 mb-1 block">Default Map View</label>
                <select value={form.mapDefault} onChange={e => setForm(f => ({ ...f, mapDefault: e.target.value }))} className="select w-full text-sm">
                  <option value="satellite">OpenStreetMap</option>
                  <option value="terrain">Terrain</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-600 dark:text-slate-400 mb-1 block">Default Center</label>
                <input className="input text-sm" defaultValue="Chennai (13.0827° N, 80.2096° E)" readOnly />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-600 dark:text-slate-400 mb-1 block">Default Zoom Level</label>
                <select className="select w-full text-sm">
                  <option>11 (City View)</option>
                  <option>12 (Zone View)</option>
                  <option>13 (Area View)</option>
                </select>
              </div>
              <button onClick={() => handleSave('map')} className="btn-primary text-sm">
                {saved === 'map' ? <><Check size={14} /> Saved!</> : <><Save size={14} /> Save Preferences</>}
              </button>
            </div>
          )}

          {tab === 'theme' && (
            <div className="space-y-5">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Theme & Appearance</h2>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Light Mode', value: false, icon: Sun,  preview: 'bg-white border-2' },
                  { label: 'Dark Mode',  value: true,  icon: Moon, preview: 'bg-slate-900 border-2' },
                ].map(t => (
                  <button
                    key={t.label}
                    onClick={() => { if (form.darkMode !== t.value) toggleDark(); }}
                    className={clsx(
                      'p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all',
                      form.darkMode === t.value ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'
                    )}
                  >
                    <div className={clsx('w-12 h-8 rounded-lg', t.preview, form.darkMode === t.value ? 'border-primary-400' : 'border-slate-300')}>
                      <div className={clsx('w-6 h-1.5 rounded mt-2 mx-auto', t.value ? 'bg-green-500' : 'bg-primary-700')} />
                    </div>
                    <t.icon size={16} className={form.darkMode === t.value ? 'text-primary-600' : 'text-slate-400'} />
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{t.label}</span>
                    {form.darkMode === t.value && <span className="text-[10px] text-primary-600 font-semibold">Active</span>}
                  </button>
                ))}
              </div>
              <p className="text-xs text-slate-400">Theme preference is saved to your browser and persists across sessions.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
