import React, { useState } from 'react';
import { X, Brain, Sparkles, Send, ShieldAlert, Cpu, Swords } from 'lucide-react';
import { useGameStore } from '../state/useGameStore';

export const WarOracleModal: React.FC = () => {
  const { setScreen, activeRealm, stats, army, territories } = useGameStore();
  const [query, setQuery] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'oracle'; text: string; thinking?: string }>>([
    {
      sender: 'oracle',
      text: 'Greetings, Commander. I am the Dimensional War Oracle. By synthesizing military doctrine from the Modern Cyber Syndicate and ancient Arcane Grimoires from Valkaria, I calculate tactical vectors to guarantee your conquest victory. How may I advise your legion?',
      thinking: 'Dimensional rift telemetry stable. Analyzing battle parameters: Modern ballistic dispersion vs Fantasy runic warding.',
    },
  ]);

  const defaultQuestions = [
    'How do I counter Modern Heavy War-Mechs using Fantasy units?',
    'What is the optimal conquest sequence for the next territory?',
    'How does Dimensional Portal travel affect active squad formations?',
    'What are the weaknesses of Rogue Syndicate Androids?',
  ];

  const handleAsk = (userQuery: string) => {
    if (!userQuery.trim() || isThinking) return;

    const newMsgs = [...messages, { sender: 'user' as const, text: userQuery }];
    setMessages(newMsgs);
    setQuery('');
    setIsThinking(true);

    // Check if Android Native Bridge is available
    const androidBridge = (window as unknown as { AndroidBridge?: { askGeminiOracle: (q: string) => void } }).AndroidBridge;

    if (androidBridge && typeof androidBridge.askGeminiOracle === 'function') {
      // Setup global callback from Android
      (window as unknown as { onGeminiOracleResponse?: (response: string, thinking: string) => void }).onGeminiOracleResponse = (res: string, think: string) => {
        setMessages((prev) => [
          ...prev,
          {
            sender: 'oracle',
            text: res,
            thinking: think,
          },
        ]);
        setIsThinking(false);
      };
      androidBridge.askGeminiOracle(userQuery);
      return;
    }

    // High Thinking Simulation fallback with deep strategic reasoning
    setTimeout(() => {
      let thinkingNote = 'Deep Strategic Evaluation:\n- Scanning enemy composition & armor thickness\n- Running 10,000 battle outcome iterations\n- Computing dimensional energy flux ratio';
      let answer = '';

      if (userQuery.toLowerCase().includes('counter') || userQuery.toLowerCase().includes('mech')) {
        thinkingNote = 'Evaluating Goliath War-Mech hydraulics vs Arcane magic: Kinetic armor rating 92%, but magical resistance only 18%. Mana bolts penetrate the conductive composite plating.';
        answer = 'STRATEGIC COUNTERMEASURE: Modern War-Mechs feature extreme ballistic armor that deflects standard rifle fire. However, their electronic servos and hydraulic actuators are vulnerable to Astral Sorcerers. Deploy 2+ Astral Sorcerers while using Silverguard Footmen in [GUARD] stance to absorb front-line heavy cannon impacts.';
      } else if (userQuery.toLowerCase().includes('sequence') || userQuery.toLowerCase().includes('territory') || userQuery.toLowerCase().includes('next')) {
        thinkingNote = 'Assessing Valkaria and Sector 9 defense values. Current commander level: ' + stats.level + ', Army count: ' + army.reduce((a, b) => a + b.count, 0) + '.';
        answer = 'CONQUEST RECOMMENDATION: Focus your assault on the Sunken Runic Sanctum in the Fantasy Realm first. Securing this provides +25 Astral Mana per minute, which generates the required essence to recruit your first Crimson Flame Drake before invading high-threat Modern Sector 9.';
      } else if (userQuery.toLowerCase().includes('portal') || userQuery.toLowerCase().includes('travel')) {
        thinkingNote = 'Dimensional displacement harmonics: Units teleporting maintain their relative coordinate vector with a 0.2s phase invulnerability window.';
        answer = 'TACTICAL DISPLACEMENT DOCTRINE: When stepping through a Dimensional Portal, your friendly units phase-shift alongside you. Command your squad into [HOLD] stance before stepping through to arrive in a tight defensive circle, preventing ambush by enemy garrison units.';
      } else {
        thinkingNote = 'Comprehensive warfare assessment: Level ' + stats.level + ' Commander loadout with ' + activeRealm + ' tactical advantage.';
        answer = `COMMANDER ADVISORY: In the ${activeRealm === 'FANTASY_REALM' ? 'Fantasy Realm' : 'Modern Sector'}, speed and positioning dictate combat. Utilize your [Q] Dimensional Dash to flank heavily shielded foes, then execute a 3-hit Arcane Slash combo. Keep your army on [FOLLOW] to concentrate firepower rather than splitting forces.`;
      }

      setMessages((prev) => [
        ...prev,
        {
          sender: 'oracle',
          text: answer,
          thinking: thinkingNote,
        },
      ]);
      setIsThinking(false);
    }, 1400);
  };

  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      background: 'rgba(2, 6, 23, 0.88)',
      backdropFilter: 'blur(12px)',
      zIndex: 60,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
    }}>
      <div style={{
        background: '#0f172a',
        border: '1px solid rgba(245, 158, 11, 0.4)',
        borderRadius: '24px',
        width: '100%',
        maxWidth: '820px',
        height: '85vh',
        boxShadow: '0 0 50px rgba(245, 158, 11, 0.3)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}>
        {/* Header */}
        <div style={{
          padding: '18px 24px',
          borderBottom: '1px solid rgba(148, 163, 184, 0.15)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'rgba(15, 23, 42, 0.8)',
        }}>
          <div>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 900, color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Brain color="#f59e0b" /> DIMENSIONAL TACTICAL ORACLE
            </h2>
            <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
              High-Thinking AI Military Advisor powered by Gemini
            </p>
          </div>
          <button
            onClick={() => setScreen('MENU')}
            style={{
              background: 'rgba(30, 41, 59, 0.8)',
              border: 'none',
              color: '#94a3b8',
              padding: '8px',
              borderRadius: '50%',
              cursor: 'pointer',
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Chat / Advice Stream */}
        <div style={{
          flex: 1,
          padding: '20px',
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
        }}>
          {messages.map((m, idx) => (
            <div
              key={idx}
              style={{
                alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '85%',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
              }}
            >
              {/* Thinking Mode Accordion / Inspection */}
              {m.thinking && (
                <div style={{
                  background: 'rgba(30, 41, 59, 0.4)',
                  borderLeft: '3px solid #f59e0b',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  fontSize: '0.75rem',
                  color: '#94a3b8',
                  fontFamily: 'monospace',
                  whiteSpace: 'pre-line',
                }}>
                  <div style={{ color: '#f59e0b', fontWeight: 700, marginBottom: '2px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Sparkles size={12} /> Strategic Reasoning Process:
                  </div>
                  {m.thinking}
                </div>
              )}

              <div style={{
                background: m.sender === 'user' ? 'linear-gradient(135deg, #0284c7, #2563eb)' : 'rgba(30, 41, 59, 0.75)',
                color: '#f8fafc',
                padding: '14px 18px',
                borderRadius: '16px',
                border: m.sender === 'user' ? 'none' : '1px solid rgba(148, 163, 184, 0.2)',
                fontSize: '0.9rem',
                lineHeight: 1.5,
              }}>
                {m.text}
              </div>
            </div>
          ))}

          {isThinking && (
            <div style={{
              alignSelf: 'flex-start',
              background: 'rgba(30, 41, 59, 0.6)',
              padding: '12px 18px',
              borderRadius: '16px',
              fontSize: '0.85rem',
              color: '#f59e0b',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontStyle: 'italic',
            }}>
              <Brain size={18} className="animate-spin" />
              Oracle reasoning through dimensional strategic scenarios...
            </div>
          )}
        </div>

        {/* Quick Suggestion Chips */}
        <div style={{
          padding: '8px 16px',
          display: 'flex',
          gap: '8px',
          overflowX: 'auto',
          background: 'rgba(15, 23, 42, 0.9)',
          borderTop: '1px solid rgba(148, 163, 184, 0.1)',
        }}>
          {defaultQuestions.map((q, i) => (
            <button
              key={i}
              onClick={() => handleAsk(q)}
              style={{
                background: 'rgba(30, 41, 59, 0.6)',
                border: '1px solid rgba(245, 158, 11, 0.3)',
                color: '#cbd5e1',
                padding: '6px 12px',
                borderRadius: '999px',
                fontSize: '0.75rem',
                whiteSpace: 'nowrap',
                cursor: 'pointer',
              }}
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div style={{
          padding: '16px 20px',
          borderTop: '1px solid rgba(148, 163, 184, 0.15)',
          display: 'flex',
          gap: '10px',
          background: '#0f172a',
        }}>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAsk(query)}
            placeholder="Ask tactical strategy, troop counters, dimensional portal advice..."
            style={{
              flex: 1,
              background: 'rgba(30, 41, 59, 0.8)',
              border: '1px solid rgba(148, 163, 184, 0.3)',
              borderRadius: '12px',
              padding: '12px 16px',
              color: '#ffffff',
              fontSize: '0.9rem',
              outline: 'none',
            }}
          />
          <button
            onClick={() => handleAsk(query)}
            disabled={!query.trim() || isThinking}
            style={{
              background: 'linear-gradient(135deg, #f59e0b, #d97706)',
              border: 'none',
              color: '#0f172a',
              padding: '12px 20px',
              borderRadius: '12px',
              fontWeight: 800,
              cursor: query.trim() && !isThinking ? 'pointer' : 'not-allowed',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
