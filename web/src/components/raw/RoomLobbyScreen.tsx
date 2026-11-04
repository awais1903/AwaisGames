import React, { useState } from 'react';
import {
  Swords,
  Settings,
  Send,
  ArrowLeft,
  Crown,
  Shield,
  Sparkles,
  Flame,
  Wand2,
} from 'lucide-react';
import { soundSynth } from '../../game/audio/SoundSynth';

interface Props {
  roomName?: string;
  onLeave: () => void;
  playerName: string;
}

interface ChatMsg {
  sender: string;
  text: string;
  isSelf?: boolean;
}

const DEFAULT_PLAYERS = [
  { name: 'Moiz (You)', isHost: true, icon: Crown, ping: 4 },
  { name: 'RogueKnight', isHost: false, icon: Swords, ping: 4 },
  { name: 'ShadowMage', isHost: false, icon: Sparkles, ping: 4 },
  { name: 'TankCommander', isHost: false, icon: Shield, ping: 4 },
  { name: 'ElfArcher', isHost: false, icon: Wand2, ping: 4 },
  { name: 'DragonLord', isHost: false, icon: Flame, ping: 4 },
  { name: 'SteelWarrior', isHost: false, icon: Swords, ping: 4 },
  { name: 'MysticPriest', isHost: false, icon: Sparkles, ping: 4 },
];

const INITIAL_CHAT: ChatMsg[] = [
  { sender: 'RogueKnight', text: 'Good luck all!' },
  { sender: 'ShadowMage', text: 'Glory to the realm!' },
  { sender: 'TankCommander', text: 'Ready!' },
  { sender: 'ElfArcher', text: "Let's do this." },
  { sender: 'DragonLord', text: 'For the World Tree!' },
];

export const RoomLobbyScreen: React.FC<Props> = ({
  roomName = 'Epic Showdown',
  onLeave,
  playerName,
}) => {
  const [chat, setChat] = useState<ChatMsg[]>(INITIAL_CHAT);
  const [inputVal, setInputVal] = useState('');

  const sendMsg = () => {
    if (!inputVal.trim()) return;
    soundSynth.uiClick();
    setChat((prev) => [
      ...prev,
      { sender: playerName || 'Commander', text: inputVal.trim(), isSelf: true },
    ]);
    setInputVal('');
  };

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #07091e 0%, #03040e 100%)',
        color: '#f8fafc',
        fontFamily: "'Marcellus', 'Cinzel', serif",
        userSelect: 'none',
      }}
    >
      {/* Background Castle courtyard */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url('./assets/IMG-20261102-WA0004_cf33fbdb.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.35,
          filter: 'blur(1px)',
          pointerEvents: 'none',
        }}
      />

      {/* Frame Border */}
      <div
        style={{
          position: 'absolute',
          inset: 8,
          border: '2px solid rgba(176,140,255,0.4)',
          boxShadow: 'inset 0 0 50px rgba(90,50,200,0.3)',
          pointerEvents: 'none',
        }}
      />

      {/* Header Bar */}
      <div
        style={{
          position: 'absolute',
          left: 36,
          right: 36,
          top: 24,
          height: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'linear-gradient(90deg, rgba(14,18,52,0.95), rgba(12,14,40,0.7))',
          padding: '0 24px',
          borderTop: '2px solid rgba(224,160,48,0.5)',
          borderBottom: '2px solid rgba(224,160,48,0.25)',
          zIndex: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Swords size={32} color="#ffd37a" />
          <span style={{ fontSize: 34, fontWeight: 800, color: '#f8fafc' }}>
            Room: {roomName}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <span style={{ fontSize: 28, color: '#e2e8f0' }}>Players: 8 / 16</span>
          <button
            onClick={() => soundSynth.uiClick()}
            style={{
              background: 'none',
              border: 'none',
              color: '#ffd37a',
              cursor: 'pointer',
              display: 'flex',
            }}
          >
            <Settings size={28} />
          </button>
        </div>
      </div>

      {/* Center Layout: Left Chat + Right Players */}
      <div
        style={{
          position: 'absolute',
          left: 48,
          right: 48,
          top: 108,
          bottom: 110,
          display: 'flex',
          gap: 32,
          zIndex: 10,
        }}
      >
        {/* Left Chat Window */}
        <div
          style={{
            width: 440,
            display: 'flex',
            flexDirection: 'column',
            background: 'rgba(8,12,36,0.85)',
            border: '1.5px solid rgba(224,160,48,0.35)',
            borderRadius: 8,
            boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
            overflow: 'hidden',
          }}
        >
          {/* Chat Messages Log */}
          <div
            style={{
              flex: 1,
              padding: '16px',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            {chat.map((msg, idx) => (
              <div
                key={idx}
                style={{
                  fontSize: 20,
                  lineHeight: 1.3,
                  color: msg.isSelf ? '#ffd37a' : '#e2e8f0',
                }}
              >
                <b style={{ color: msg.isSelf ? '#ffd37a' : '#60a5fa' }}>
                  {msg.sender}:
                </b>{' '}
                <span>{msg.text}</span>
              </div>
            ))}
          </div>

          {/* Chat Input */}
          <div
            style={{
              padding: '10px 12px',
              background: 'rgba(5,7,22,0.95)',
              borderTop: '1px solid rgba(224,160,48,0.25)',
              display: 'flex',
              gap: 8,
            }}
          >
            <input
              type="text"
              placeholder="Type a message..."
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') sendMsg();
              }}
              style={{
                flex: 1,
                height: 44,
                background: 'rgba(20,24,60,0.7)',
                border: '1px solid rgba(148,163,184,0.3)',
                borderRadius: 4,
                padding: '0 12px',
                color: '#fff',
                fontFamily: "'Marcellus', serif",
                fontSize: 18,
                outline: 'none',
              }}
            />
            <button
              onClick={sendMsg}
              style={{
                width: 46,
                height: 44,
                background: 'linear-gradient(180deg, #2563eb, #1d4ed8)',
                border: '1px solid #60a5fa',
                borderRadius: 4,
                color: '#fff',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Send size={20} />
            </button>
          </div>
        </div>

        {/* Right Players List */}
        <div
          style={{
            flex: 1,
            background: 'rgba(8,12,36,0.85)',
            border: '1.5px solid rgba(224,160,48,0.35)',
            borderRadius: 8,
            boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
            padding: '14px 20px',
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            overflowY: 'auto',
          }}
        >
          {DEFAULT_PLAYERS.map((player, i) => {
            const Icon = player.icon;
            return (
              <div
                key={i}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '10px 16px',
                  background: player.isHost
                    ? 'rgba(224,160,48,0.12)'
                    : 'rgba(15,20,52,0.6)',
                  borderRadius: 6,
                  border: player.isHost
                    ? '1px solid rgba(224,160,48,0.5)'
                    : '1px solid rgba(148,163,184,0.15)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <Icon
                    size={22}
                    color={player.isHost ? '#ffd37a' : '#94a3b8'}
                  />
                  <span
                    style={{
                      fontSize: 24,
                      fontWeight: player.isHost ? 800 : 600,
                      color: player.isHost ? '#ffd37a' : '#f8fafc',
                    }}
                  >
                    {player.name}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  {player.isHost && (
                    <span
                      style={{
                        fontSize: 20,
                        color: '#ffd37a',
                        fontWeight: 700,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                      }}
                    >
                      👑 Host
                    </span>
                  )}
                  {/* Ping bars */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-end',
                      gap: 3,
                      height: 22,
                    }}
                  >
                    {[6, 11, 16, 22].map((h, bi) => (
                      <span
                        key={bi}
                        style={{
                          width: 4,
                          height: h,
                          background: '#4ade80',
                          borderRadius: 1,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Bar: Leave Room + Spinner */}
      <div
        style={{
          position: 'absolute',
          left: 48,
          right: 48,
          bottom: 24,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 10,
        }}
      >
        {/* Leave Room Button */}
        <button
          onClick={() => {
            soundSynth.uiClick();
            onLeave();
          }}
          style={{
            height: 62,
            padding: '0 28px',
            border: 'none',
            cursor: 'pointer',
            background: 'linear-gradient(180deg, #94a3b8, #475569)',
            clipPath:
              'polygon(10px 0, calc(100% - 10px) 0, 100% 10px, 100% calc(100% - 10px), calc(100% - 10px) 100%, 10px 100%, 0 calc(100% - 10px), 0 10px)',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            color: '#fff',
            fontSize: 26,
            fontFamily: "'Marcellus', serif",
            fontWeight: 700,
            boxShadow: '0 4px 12px rgba(0,0,0,0.6)',
          }}
        >
          <ArrowLeft size={24} />
          <span>Leave Room</span>
        </button>

        {/* Waiting spinner */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            fontSize: 24,
            color: '#cbd5e1',
          }}
        >
          <span>Waiting for more players...</span>
          <div
            style={{
              width: 24,
              height: 24,
              borderRadius: '50%',
              border: '3px solid rgba(255,255,255,0.2)',
              borderTopColor: '#ffd37a',
              animation: 'spin 1s linear infinite',
            }}
          />
        </div>
      </div>
    </div>
  );
};
