import React, { useState } from 'react';
import {
  Save,
  Download,
  Trash2,
  X,
  Clock,
  Shield,
  Sparkles,
  CheckCircle,
} from 'lucide-react';
import { useRealmsAtWarStore } from '../../state/useRealmsAtWarStore';
import { rtsAudio } from '../../game/rts/RTSAudio';

export const SaveLoadModal: React.FC = () => {
  const { setScreen, saveSlots, saveGameToSlot, loadGameFromSlot } = useRealmsAtWarStore();
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setFeedbackMsg(msg);
    setTimeout(() => setFeedbackMsg(null), 3000);
  };

  const handleSave = (slotId: number) => {
    saveGameToSlot(slotId);
    showToast(`Progress successfully recorded to Slot ${slotId}!`);
  };

  const handleLoad = (slotId: number) => {
    const success = loadGameFromSlot(slotId);
    if (success) {
      showToast(`Slot ${slotId} loaded! Deploying to battlefield...`);
    } else {
      showToast(`Slot ${slotId} is empty! Save game first.`);
    }
  };

  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      background: 'rgba(5, 10, 20, 0.94)',
      backdropFilter: 'blur(12px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      zIndex: 100,
      color: '#f8fafc',
    }}>
      <div style={{
        width: '100%',
        maxWidth: '720px',
        background: 'linear-gradient(180deg, #1e293b 0%, #0f172a 100%)',
        border: '1px solid rgba(34, 197, 94, 0.4)',
        borderRadius: '16px',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.8), 0 0 30px rgba(34, 197, 94, 0.2)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}>
        {/* Header */}
        <div style={{
          padding: '18px 24px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'rgba(0, 0, 0, 0.4)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Save color="#22c55e" size={26} />
            <div>
              <h2 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 900, letterSpacing: '0.05em' }}>
                WAR ARCHIVES & SAVE MANAGEMENT
              </h2>
              <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                Preserve campaign conquest states, tech unlocks, and frontline command records
              </div>
            </div>
          </div>
          <button
            onClick={() => setScreen('MAIN_MENU')}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#94a3b8',
              cursor: 'pointer',
              padding: '6px',
              borderRadius: '8px',
            }}
          >
            <X size={22} />
          </button>
        </div>

        {/* Feedback message */}
        {feedbackMsg && (
          <div style={{
            background: 'rgba(34, 197, 94, 0.2)',
            borderBottom: '1px solid #22c55e',
            padding: '10px 24px',
            fontSize: '0.85rem',
            color: '#86efac',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}>
            <CheckCircle size={16} />
            <span>{feedbackMsg}</span>
          </div>
        )}

        {/* Save Slots List */}
        <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {saveSlots.map((slot) => {
            const hasData = slot.timestamp > 0;
            return (
              <div
                key={slot.slotId}
                style={{
                  background: 'rgba(15, 23, 42, 0.7)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '12px',
                  padding: '16px 20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '16px',
                }}
              >
                {/* Slot info */}
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{
                      fontWeight: 900,
                      fontSize: '0.75rem',
                      background: '#334155',
                      padding: '3px 8px',
                      borderRadius: '4px',
                      color: '#f8fafc',
                    }}>
                      SLOT {slot.slotId}
                    </span>
                    <span style={{ fontWeight: 800, fontSize: '1rem', color: hasData ? '#f8fafc' : '#64748b' }}>
                      {slot.saveName}
                    </span>
                  </div>

                  {hasData ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px', fontSize: '0.78rem', color: '#94a3b8', marginTop: '6px' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Clock size={13} /> {new Date(slot.timestamp).toLocaleDateString()} {new Date(slot.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                      <span>•</span>
                      <span style={{ color: slot.faction === 'MODERN_HUMAN' ? '#38bdf8' : '#c084fc', fontWeight: 700 }}>
                        {slot.faction === 'MODERN_HUMAN' ? 'Modern Military' : 'Fantasy Order'}
                      </span>
                      <span>•</span>
                      <span style={{ color: '#f59e0b', fontWeight: 700 }}>
                        {slot.difficulty}
                      </span>
                      <span>•</span>
                      <span>Mission {slot.currentMissionIndex + 1}</span>
                    </div>
                  ) : (
                    <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '4px' }}>
                      Empty Slot — Ready for deployment record
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={() => handleSave(slot.slotId)}
                    style={{
                      background: '#0284c7',
                      border: 'none',
                      borderRadius: '8px',
                      padding: '8px 14px',
                      color: '#ffffff',
                      fontWeight: 800,
                      fontSize: '0.8rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                  >
                    <Save size={14} />
                    <span>SAVE</span>
                  </button>

                  <button
                    onClick={() => handleLoad(slot.slotId)}
                    disabled={!hasData}
                    style={{
                      background: hasData ? '#16a34a' : '#334155',
                      border: 'none',
                      borderRadius: '8px',
                      padding: '8px 14px',
                      color: hasData ? '#ffffff' : '#64748b',
                      fontWeight: 800,
                      fontSize: '0.8rem',
                      cursor: hasData ? 'pointer' : 'not-allowed',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                  >
                    <Download size={14} />
                    <span>LOAD</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div style={{
          padding: '16px 24px',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex',
          justifyContent: 'flex-end',
          background: 'rgba(0, 0, 0, 0.4)',
        }}>
          <button
            onClick={() => setScreen('MAIN_MENU')}
            style={{
              background: '#334155',
              border: 'none',
              borderRadius: '8px',
              padding: '10px 24px',
              color: '#ffffff',
              fontWeight: 700,
              fontSize: '0.9rem',
              cursor: 'pointer',
            }}
          >
            Return to Menu
          </button>
        </div>
      </div>
    </div>
  );
};
