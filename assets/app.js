"use strict";
/* AwaisGames portal — original code. Game data + tile rendering + player. */

const CREDIT = "Original build · AwaisGames";

const GAMES = [
  { slug:"neon-2048", cover:true, big:true, name:"Neon 2048", cat:"puzzle", trending:true,
    how:"Arrow keys or swipe to slide the tiles. Match two of a number to double it — reach 2048!",
    art:["#f59e0b","#ef4444",'<rect x="26" y="26" width="46" height="46" rx="10" fill="#fff" opacity=".92"/><text x="49" y="59" font-size="24" font-weight="900" text-anchor="middle" fill="#b45309">2</text><rect x="80" y="26" width="46" height="46" rx="10" fill="#fff" opacity=".75"/><text x="103" y="59" font-size="24" font-weight="900" text-anchor="middle" fill="#b45309">4</text><rect x="26" y="80" width="46" height="46" rx="10" fill="#fff" opacity=".75"/><text x="49" y="113" font-size="24" font-weight="900" text-anchor="middle" fill="#b45309">8</text><rect x="80" y="80" width="46" height="46" rx="10" fill="#7c2d12"/><text x="103" y="110" font-size="17" font-weight="900" text-anchor="middle" fill="#fde68a">2048</text>'] },
  { slug:"snake", cover:true, name:"Snake", cat:"arcade", trending:true,
    how:"Arrow keys, WASD or swipe to steer. Eat apples, grow long, don't bite yourself!",
    art:["#16a34a","#065f46",'<path d="M30 108 q30-44 52-40 q26 5 22-24" fill="none" stroke="#bbf7d0" stroke-width="15" stroke-linecap="round"/><circle cx="104" cy="42" r="10" fill="#dcfce7"/><circle cx="101" cy="39" r="2.6" fill="#14532d"/><circle cx="108" cy="39" r="2.6" fill="#14532d"/><circle cx="42" cy="42" r="12" fill="#ef4444"/><path d="M42 30 q2-8 10-9" stroke="#166534" stroke-width="4" fill="none" stroke-linecap="round"/>'] },
  { slug:"block-stack", cover:true, name:"Block Stack", cat:"puzzle", trending:true,
    how:"Arrow keys to move and rotate, Down to drop faster. Fill a full row to clear it.",
    art:["#2563eb","#7c3aed",'<rect x="24" y="96" width="26" height="26" rx="4" fill="#f472b6"/><rect x="52" y="96" width="26" height="26" rx="4" fill="#facc15"/><rect x="80" y="96" width="26" height="26" rx="4" fill="#38bdf8"/><rect x="108" y="96" width="26" height="26" rx="4" fill="#4ade80"/><rect x="52" y="68" width="26" height="26" rx="4" fill="#38bdf8"/><rect x="80" y="68" width="26" height="26" rx="4" fill="#38bdf8"/><rect x="80" y="40" width="26" height="26" rx="4" fill="#38bdf8"/><rect x="38" y="18" width="26" height="26" rx="4" fill="#fb923c"/><rect x="66" y="18" width="26" height="26" rx="4" fill="#fb923c"/>'] },
  { slug:"flappy-wing", cover:true, name:"Flappy Wing", cat:"arcade", trending:true,
    how:"Click, tap or press Space to flap. Thread the pipes and chase a high score.",
    art:["#0ea5e9","#0369a1",'<rect x="102" y="0" width="26" height="58" fill="#22c55e"/><rect x="97" y="52" width="36" height="13" rx="3" fill="#16a34a"/><rect x="102" y="96" width="26" height="56" fill="#22c55e"/><rect x="97" y="89" width="36" height="13" rx="3" fill="#16a34a"/><ellipse cx="58" cy="76" rx="24" ry="18" fill="#facc15"/><circle cx="72" cy="68" r="11" fill="#fde047"/><circle cx="75" cy="66" r="2.6" fill="#1f2937"/><path d="M82 70 l12 4-12 4z" fill="#f97316"/><path d="M40 84 q-12 2-16-8 q10 0 14-4" fill="#f59e0b"/>'] },
  { slug:"breakout", cover:true, name:"Breakout Smash", cat:"arcade",
    how:"Move the paddle with mouse, touch or arrow keys. Bounce the ball and smash every brick.",
    art:["#db2777","#831843",'<rect x="22" y="24" width="30" height="14" rx="4" fill="#f472b6"/><rect x="56" y="24" width="30" height="14" rx="4" fill="#facc15"/><rect x="90" y="24" width="30" height="14" rx="4" fill="#38bdf8"/><rect x="22" y="44" width="30" height="14" rx="4" fill="#4ade80"/><rect x="56" y="44" width="30" height="14" rx="4" fill="#fb923c"/><rect x="90" y="44" width="30" height="14" rx="4" fill="#a78bfa"/><circle cx="72" cy="88" r="9" fill="#fff"/><rect x="42" y="122" width="68" height="11" rx="5.5" fill="#fff"/>'] },
  { slug:"minesweeper", cover:true, name:"Mine Sweeper", cat:"puzzle",
    how:"Click a square to reveal it. Numbers tell how many mines touch it — flag the mines, clear the board.",
    art:["#475569","#0f766e",'<circle cx="62" cy="66" r="24" fill="#1f2937"/><path d="M62 32v12M62 88v12M28 66h12M84 66h12M38 42l8 8M78 82l8 8M86 42l-8 8M46 82l-8 8" stroke="#1f2937" stroke-width="7" stroke-linecap="round"/><circle cx="54" cy="58" r="6" fill="#6b7280"/><rect x="98" y="30" width="5" height="34" fill="#92400e"/><path d="M103 30 l22 7-22 7z" fill="#ef4444"/>'] },
  { slug:"memory-match", cover:true, name:"Memory Match", cat:"puzzle",
    how:"Flip two cards at a time and find all the matching pairs in as few moves as you can.",
    art:["#7c3aed","#db2777",'<rect x="22" y="30" width="48" height="64" rx="9" fill="#fff" transform="rotate(-7 46 62)"/><path d="M46 48 l4.5 9 10 1.5-7.2 7 1.7 10-9-4.7-9 4.7 1.7-10-7.2-7 10-1.5z" fill="#f59e0b" transform="rotate(-7 46 62)"/><rect x="84" y="38" width="48" height="64" rx="9" fill="#312e81" transform="rotate(8 108 70)"/><text x="108" y="84" font-size="30" font-weight="900" text-anchor="middle" fill="#c4b5fd" transform="rotate(8 108 70)">?</text>'] },
  { slug:"simon-glow", cover:true, name:"Simon Glow", cat:"puzzle",
    how:"Watch the colours light up, then repeat the sequence. It gets one step longer every round.",
    art:["#111827","#374151",'<path d="M76 20 a56 56 0 0 1 40 40 L76 76z" fill="#ef4444"/><path d="M132 76 a56 56 0 0 1-40 40 L76 76z" fill="#facc15"/><path d="M76 132 a56 56 0 0 1-40-40 L76 76z" fill="#22c55e"/><path d="M20 76 a56 56 0 0 1 40-40 L76 76z" fill="#3b82f6"/><circle cx="76" cy="76" r="17" fill="#e5e7eb"/>'] },
  { slug:"tic-tac-toe", cover:true, name:"Tic Tac Toe", cat:"2player", trending:true,
    how:"Play vs the computer or pass-and-play with a friend. Get three in a row to win.",
    art:["#0891b2","#155e75",'<path d="M52 22v108M100 22v108M22 52h108M22 100h108" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".85"/><path d="M32 32 l14 14M46 32 L32 46" stroke="#fda4af" stroke-width="7" stroke-linecap="round"/><circle cx="76" cy="76" r="11" fill="none" stroke="#fde047" stroke-width="7"/><path d="M104 88 l14 14M118 88 l-14 14" stroke="#fda4af" stroke-width="7" stroke-linecap="round"/>'] },
  { slug:"space-rocks", cover:true, name:"Space Rocks", cat:"arcade",
    how:"Arrow keys or on-screen buttons to fly and shoot. Blast the asteroids, don't get hit.",
    art:["#1e1b4b","#0ea5e9",'<path d="M66 96 l14-34 14 34-14-8z" fill="#e0f2fe"/><circle cx="80" cy="76" r="5" fill="#0284c7"/><path d="M72 100 q8 14 0 22M88 100 q-8 14 0 22" stroke="#fb923c" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M112 34 l14 6-3 15-15 4-7-12z" fill="#78716c"/><path d="M26 44 l11 4-2 12-12 3-6-10z" fill="#a8a29e"/><circle cx="40" cy="110" r="2.6" fill="#fff"/><circle cx="122" cy="116" r="2.2" fill="#fff"/><circle cx="30" cy="20" r="2.2" fill="#fff"/>'] },
  { slug:"pong-duel", cover:true, name:"Pong Duel", cat:"2player",
    how:"Vs computer or 2 players on one keyboard: W/S and Arrow Up/Down. First to 7 wins.",
    art:["#0f766e","#134e4a",'<path d="M76 14v124" stroke="#99f6e4" stroke-width="4" stroke-dasharray="8 9" opacity=".7"/><rect x="20" y="46" width="10" height="52" rx="5" fill="#fff"/><rect x="122" y="66" width="10" height="52" rx="5" fill="#fff"/><circle cx="88" cy="52" r="8" fill="#facc15"/>'] },
  { slug:"sky-hopper", cover:true, name:"Sky Hopper", cat:"arcade",
    how:"Arrow keys or tilt by dragging to bounce left and right. Land on platforms, climb as high as you can.",
    art:["#38bdf8","#1d4ed8",'<rect x="16" y="116" width="52" height="10" rx="5" fill="#22c55e"/><rect x="88" y="82" width="52" height="10" rx="5" fill="#22c55e"/><rect x="30" y="46" width="52" height="10" rx="5" fill="#16a34a"/><ellipse cx="66" cy="98" rx="14" ry="12" fill="#f472b6"/><circle cx="61" cy="95" r="2.6" fill="#831843"/><circle cx="71" cy="95" r="2.6" fill="#831843"/><path d="M56 108 q10 6 20 0" stroke="#831843" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="128" cy="24" r="11" fill="#fef08a"/>'] },
  { slug:"desert-runner", cover:true, name:"Desert Runner", cat:"arcade", trending:true,
    how:"Space, tap or Arrow Up to jump the cacti. The longer you run, the faster it gets.",
    art:["#f59e0b","#b45309",'<circle cx="124" cy="26" r="13" fill="#fef08a"/><path d="M0 122 h152" stroke="#92400e" stroke-width="5"/><ellipse cx="58" cy="88" rx="22" ry="15" fill="#78716c"/><path d="M74 78 l14-12 4 8-10 10" fill="#78716c"/><circle cx="90" cy="64" r="3" fill="#292524"/><path d="M44 100 l-4 20M70 100 l4 20" stroke="#57534e" stroke-width="6" stroke-linecap="round"/><path d="M112 122v-26M112 104 q-10-2-10-12M112 98 q10-2 10-12" stroke="#15803d" stroke-width="6" fill="none" stroke-linecap="round"/>'] },
  { slug:"neon-racer", cover:true, name:"Neon Racer", cat:"racing", trending:true,
    how:"Arrow keys or touch buttons to change lanes and dodge traffic. Near misses earn bonus points.",
    art:["#111827","#7c3aed",'<path d="M46 0h60l14 152H32z" fill="#1f2937"/><path d="M76 6v20M76 44v20M76 82v20M76 120v20" stroke="#facc15" stroke-width="5"/><path d="M52 96 q0-8 8-10 l6-14 q2-5 10-5 t10 5 l6 14 q8 2 8 10 l-2 22 q0 4-6 4 h-6 q-4 0-4-4 v-6H70v6 q0 4-4 4 h-6 q-6 0-6-4z" fill="#ef4444"/><rect x="66" y="76" width="20" height="12" rx="3" fill="#bae6fd"/><path d="M102 30 q6 0 7 8 l3 12-16 0 3-12 q1-8 3-8z" fill="#38bdf8" opacity=".9"/>'] },
  { slug:"connect-four", cover:true, name:"Connect Four", cat:"2player",
    how:"Two players, one device. Take turns dropping discs — first to connect four in a line wins.",
    art:["#1d4ed8","#1e3a8a",'<rect x="18" y="26" width="116" height="100" rx="12" fill="#2563eb"/><g fill="#172554"><circle cx="36" cy="46" r="10"/><circle cx="65" cy="46" r="10"/><circle cx="94" cy="46" r="10"/><circle cx="123" cy="46" r="10"/><circle cx="36" cy="76" r="10"/><circle cx="94" cy="76" r="10"/><circle cx="123" cy="76" r="10"/><circle cx="36" cy="106" r="10"/><circle cx="123" cy="106" r="10"/></g><circle cx="65" cy="76" r="10" fill="#ef4444"/><circle cx="65" cy="106" r="10" fill="#ef4444"/><circle cx="94" cy="106" r="10" fill="#facc15"/>'] },
  { slug:"stack-tower", cover:true, name:"Stack Tower", cat:"arcade", trending:true, credit:"Original — AwaisGames",
    how:"The block slides back and forth — tap, click or press Space to drop it. Overhang gets trimmed, perfect drops build your combo!",
    art:["#db2777","#7c3aed",'<rect x="34" y="112" width="84" height="17" rx="4" fill="#facc15"/><rect x="42" y="93" width="72" height="17" rx="4" fill="#38bdf8"/><rect x="52" y="74" width="60" height="17" rx="4" fill="#4ade80"/><rect x="46" y="55" width="66" height="17" rx="4" fill="#fb923c"/><rect x="86" y="26" width="58" height="17" rx="4" fill="#a78bfa"/><path d="M115 52v14" stroke="#fff" stroke-width="3" stroke-dasharray="4 5"/>'] },
  { slug:"color-rush", cover:true, name:"Color Rush", cat:"puzzle", trending:true, credit:"Original — AwaisGames",
    how:"The word lies — trust the INK colour! Tap the colour the word is written in before the timer drains. Streaks multiply your score.",
    art:["#312e81","#1e1b4b",'<text x="76" y="66" font-size="30" font-weight="900" text-anchor="middle" fill="#ef4444">BLUE</text><text x="76" y="102" font-size="30" font-weight="900" text-anchor="middle" fill="#facc15">PINK</text><rect x="24" y="118" width="104" height="9" rx="4.5" fill="#22c55e"/><rect x="24" y="118" width="66" height="9" rx="4.5" fill="#f472b6"/>'] },
  { slug:"rapid-reflex", cover:true, name:"Rapid Reflex", cat:"arcade", credit:"Original — AwaisGames",
    how:"30 seconds! Tap gold targets and pink stars for points, chain combos for multipliers — but never tap a bomb.",
    art:["#b45309","#78350f",'<circle cx="58" cy="66" r="30" fill="#facc15"/><circle cx="58" cy="66" r="19" fill="#fef08a"/><circle cx="58" cy="66" r="8" fill="#f59e0b"/><path d="M52 118 l4-10 4 12 4-14 4 12 4-10" stroke="#f472b6" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="118" cy="40" r="14" fill="#1f2937"/><path d="M118 26 q2-8 10-9" stroke="#9ca3af" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="113" cy="36" r="3" fill="#6b7280"/>'] },  { slug:"road-hopper", big:true, name:"Road Hopper 3D", cat:"3d", trending:true, credit:"From sausi-7/games · MIT",
    how:"Arrow keys, WASD, swipe or the on-screen pad to hop. Cross the roads, rivers and rails — don't get squashed!",
    art:["#0284c7","#065f46",'<rect x="0" y="98" width="152" height="54" fill="#334155"/><path d="M0 125h152" stroke="#facc15" stroke-width="5" stroke-dasharray="18 14"/><rect x="96" y="104" width="34" height="20" rx="5" fill="#ef4444"/><rect x="104" y="97" width="18" height="10" rx="3" fill="#fca5a5"/><rect x="18" y="52" width="30" height="26" rx="6" fill="#fff"/><circle cx="44" cy="58" r="4" fill="#f97316"/><path d="M48 62 l12 4-12 4z" fill="#f97316"/><path d="M24 78 l-4 12M40 78 l4 12" stroke="#f97316" stroke-width="4" stroke-linecap="round"/><rect x="0" y="14" width="152" height="16" fill="#38bdf8" opacity=".55"/>'] },
  { slug:"car-runner-3d", name:"Car Runner 3D", cat:"3d", credit:"From sausi-7/games · MIT",
    how:"Arrow keys or swipe to change lanes. Dodge the traffic, collect coins and hit the target to win.",
    art:["#111827","#1e293b",'<path d="M52 152 L72 40 h8 L100 152z" fill="#374151"/><path d="M75 132v-14M76 106V94M76 82V72" stroke="#facc15" stroke-width="4"/><path d="M40 108 q0-9 9-11 l7-15 q2-6 11-6 t11 6 l7 15 q9 2 9 11 l-2 24 q0 5-7 5 h-6 q-5 0-5-5 v-7H59v7 q0 5-5 5 h-6 q-7 0-7-5z" fill="#ef4444" transform="translate(9,18) scale(0.88)"/><circle cx="30" cy="34" r="9" fill="#facc15"/><text x="30" y="39" font-size="12" font-weight="900" text-anchor="middle" fill="#92400e">$</text><circle cx="122" cy="24" r="7" fill="#facc15"/><text x="122" y="29" font-size="10" font-weight="900" text-anchor="middle" fill="#92400e">$</text>'] },
  { slug:"tunnel-rush", name:"Tunnel Rush 3D", cat:"3d", credit:"From sausi-7/games · MIT",
    how:"Arrow keys or WASD to steer inside the tunnel. Dodge the glowing obstacle rings and fly as far as you can.",
    art:["#1e1b4b","#312e81",'<rect x="8" y="8" width="136" height="136" rx="18" fill="none" stroke="#3b82f6" stroke-width="7"/><rect x="30" y="30" width="92" height="92" rx="14" fill="none" stroke="#8b5cf6" stroke-width="7"/><rect x="50" y="50" width="52" height="52" rx="10" fill="none" stroke="#ec4899" stroke-width="7"/><circle cx="76" cy="76" r="11" fill="#facc15"/><path d="M76 96 v22M76 118 l-9 12M76 118 l9 12" stroke="#facc15" stroke-width="5" stroke-linecap="round"/>'] },
  { slug:"chess", name:"Chess", cat:"board", credit:"From sausi-7/games · MIT",
    how:"Tap one of your pieces, then tap a highlighted square to move it. Checkmate the computer's king to win.",
    art:["#92400e","#451a03",'<rect x="22" y="22" width="108" height="108" fill="#fef3c7"/><g fill="#b45309"><rect x="22" y="22" width="27" height="27"/><rect x="76" y="22" width="27" height="27"/><rect x="103" y="49" width="27" height="27"/><rect x="49" y="49" width="27" height="27"/><rect x="22" y="76" width="27" height="27"/><rect x="76" y="76" width="27" height="27"/><rect x="49" y="103" width="27" height="27"/><rect x="103" y="103" width="27" height="27"/></g><text x="63" y="86" font-size="52" text-anchor="middle" fill="#1f2937">♞</text>'] },
  { slug:"ludo", name:"Ludo", cat:"board", credit:"From sausi-7/games · MIT",
    how:"Roll the dice and race all four of your tokens home. You vs 3 AI rivals — land on a rival to send it back!",
    art:["#f1f5f9","#cbd5e1",'<rect x="20" y="20" width="112" height="112" rx="10" fill="#fff"/><rect x="20" y="20" width="45" height="45" fill="#ef4444"/><rect x="87" y="20" width="45" height="45" fill="#22c55e"/><rect x="20" y="87" width="45" height="45" fill="#facc15"/><rect x="87" y="87" width="45" height="45" fill="#3b82f6"/><path d="M65 20h22v112H65zM20 65h112v22H20z" fill="#e2e8f0"/><circle cx="42" cy="42" r="9" fill="#fff"/><circle cx="110" cy="42" r="9" fill="#fff"/><circle cx="42" cy="110" r="9" fill="#fff"/><circle cx="110" cy="110" r="9" fill="#fff"/><rect x="98" y="98" width="30" height="30" rx="7" fill="#1f2937"/><circle cx="107" cy="107" r="3.4" fill="#fff"/><circle cx="119" cy="119" r="3.4" fill="#fff"/><circle cx="119" cy="107" r="3.4" fill="#fff"/><circle cx="107" cy="119" r="3.4" fill="#fff"/>'] },
  { slug:"sudoku", name:"Sudoku", cat:"puzzle", credit:"From sausi-7/games · MIT",
    how:"Fill every row, column and 3×3 box with the numbers 1 to 9 — no repeats. Beat the clock!",
    art:["#0f766e","#134e4a",'<rect x="24" y="24" width="104" height="104" rx="8" fill="#f0fdfa"/><path d="M59 24v104M94 24v104M24 59h104M24 94h104" stroke="#0f766e" stroke-width="5"/><path d="M41 24v104M76 24v104M111 24v104M24 41h104M24 76h104M24 111h104" stroke="#99f6e4" stroke-width="2"/><text x="41" y="52" font-size="24" font-weight="900" text-anchor="middle" fill="#0f766e">5</text><text x="111" y="86" font-size="24" font-weight="900" text-anchor="middle" fill="#0f766e">9</text><text x="76" y="121" font-size="24" font-weight="900" text-anchor="middle" fill="#0f766e">3</text>'] },
  { slug:"bubble-shooter", name:"Bubble Shooter", cat:"puzzle", credit:"From sausi-7/games · MIT",
    how:"Swipe or drag to aim the cannon, release to shoot. Match 3 or more bubbles of the same colour to pop them.",
    art:["#7c3aed","#4c1d95",'<circle cx="42" cy="34" r="15" fill="#ef4444"/><circle cx="74" cy="28" r="15" fill="#3b82f6"/><circle cx="106" cy="34" r="15" fill="#facc15"/><circle cx="58" cy="60" r="15" fill="#22c55e"/><circle cx="90" cy="60" r="15" fill="#ec4899"/><circle cx="36" cy="30" r="5" fill="#fff" opacity=".5"/><circle cx="70" cy="24" r="5" fill="#fff" opacity=".5"/><path d="M62 132 L76 100 L90 132z" fill="#f97316"/><circle cx="76" cy="94" r="10" fill="#ef4444"/><rect x="46" y="132" width="60" height="10" rx="5" fill="#1f2937"/>'] },
  { slug:"veggie-merge", name:"Veggie Merge", cat:"puzzle", trending:true, credit:"From sausi-7/games · MIT",
    how:"Aim and drop vegetables into the box. Two of a kind merge into a bigger veggie — don't let the box overflow!",
    art:["#16a34a","#14532d",'<rect x="26" y="34" width="100" height="96" rx="8" fill="none" stroke="#bbf7d0" stroke-width="6"/><circle cx="52" cy="106" r="15" fill="#f97316"/><path d="M52 91 q2-9 10-11" stroke="#15803d" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="88" cy="110" r="20" fill="#a855f7"/><circle cx="112" cy="76" r="27" fill="#22c55e"/><path d="M94 66 a27 27 0 0 1 36 0M97 84 a27 27 0 0 0 30 4" stroke="#14532d" stroke-width="4" fill="none"/><circle cx="58" cy="56" r="11" fill="#ef4444"/><path d="M58 45 q1-6 6-8" stroke="#15803d" stroke-width="3.4" fill="none" stroke-linecap="round"/>'] },
  { slug:"maze-chase", name:"Maze Chase", cat:"arcade", credit:"From sausi-7/games · MIT",
    how:"Arrow keys or the on-screen buttons to steer. Eat every dot in the maze — grab a power pellet to chase the ghosts!",
    art:["#172554","#1e3a8a",'<path d="M14 40h52M86 14v52M66 112h72M40 86H14" stroke="#3b82f6" stroke-width="9" stroke-linecap="round"/><circle cx="30" cy="118" r="4" fill="#fff"/><circle cx="56" cy="118" r="4" fill="#fff"/><circle cx="118" cy="40" r="4" fill="#fff"/><circle cx="118" cy="66" r="4" fill="#fff"/><path d="M104 78 a20 20 0 1 1 14 33 l-14-8-6 8-6-8z" fill="#facc15" transform="rotate(180 104 96)"/><path d="M44 30 a13 13 0 0 1 26 0 v14 l-4-5-5 5-4-5-5 5-4-5z" fill="#f472b6"/><circle cx="52" cy="28" r="2.6" fill="#172554"/><circle cx="62" cy="28" r="2.6" fill="#172554"/>'] },
  { slug:"penalty-shootout", name:"Penalty Shootout", cat:"arcade", credit:"From sausi-7/games · MIT",
    how:"Pick left, centre or right and shoot — then choose where to dive and save the CPU's kicks. Best of 5 rounds.",
    art:["#15803d","#14532d",'<rect x="18" y="26" width="116" height="66" fill="none" stroke="#fff" stroke-width="6"/><path d="M18 48h116M52 26v66M100 26v66" stroke="#fff" stroke-width="2.4" opacity=".55"/><circle cx="76" cy="112" r="13" fill="#fff"/><path d="M76 99 a13 13 0 0 1 8 22M68 104 a13 13 0 0 0 4 16" stroke="#1f2937" stroke-width="2.4" fill="none"/><path d="M40 66 q6-14 14-16 l-2 10 8 8-6 6-8-8-4 8z" fill="#facc15"/>'] },
  { slug:"heads-football", name:"Heads Football", cat:"arcade", credit:"From sausi-7/games · MIT",
    how:"Move with the arrow keys, jump and kick with Space — touch buttons on mobile. Score more goals than the CPU in 60 seconds!",
    art:["#0369a1","#075985",'<rect x="0" y="118" width="152" height="34" fill="#16a34a"/><path d="M0 118h152" stroke="#fff" stroke-width="3"/><circle cx="48" cy="76" r="24" fill="#fbbf24"/><path d="M24 70 a24 24 0 0 1 48 0 l0-6 a24 18 0 0 0-48 0z" fill="#7c2d12"/><circle cx="40" cy="74" r="3" fill="#1f2937"/><circle cx="56" cy="74" r="3" fill="#1f2937"/><path d="M38 88 q10 7 20 0" stroke="#1f2937" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="108" cy="98" r="12" fill="#fff"/><path d="M108 86 l4 8-4 6-4-6z" fill="#1f2937"/><rect x="128" y="52" width="16" height="66" fill="none" stroke="#fff" stroke-width="4"/>'] },  { slug:"grapple-bot", name:"Grapple Bot", cat:"arcade", trending:true, cover:true, credit:"Original — AwaisGames",
    how:"Hold mouse, touch or Space to fire the hook and swing — release to fly! Nudge with the arrow keys, snatch gold bolts and reach the flag in all 4 levels.",
    art:["#0284c7","#0c4a6e",'<circle cx="118" cy="26" r="13" fill="none" stroke="#fb923c" stroke-width="7"/><path d="M112 36 L66 84" stroke="#e0f2fe" stroke-width="4"/><circle cx="58" cy="94" r="21" fill="#e2e8f0"/><circle cx="58" cy="94" r="21" fill="none" stroke="#94a3b8" stroke-width="3"/><circle cx="52" cy="91" r="4" fill="#0f172a"/><circle cx="65" cy="91" r="4" fill="#0f172a"/><path d="M50 103 q8 6 16 0" stroke="#0f172a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M58 73 v-9" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/><circle cx="58" cy="61" r="4" fill="#ef4444"/><path d="M28 128 l7-12 7 12-7 5z" fill="#facc15"/><rect x="0" y="136" width="152" height="16" fill="#166534"/><rect x="96" y="120" width="56" height="16" rx="4" fill="#475569"/>'] },
  { slug:"wobble-wheels", name:"Wobble Wheels", cat:"racing", trending:true, cover:true, credit:"Original — AwaisGames",
    how:"Right / D is gas, Left / A is brake — balance the truck over endless hills. Gas in the air tips the nose up, brake tips it down. Never land on the roof!",
    art:["#38bdf8","#166534",'<path d="M0 108 Q38 78 76 104 T152 96 V152 H0z" fill="#22c55e"/><path d="M0 118 Q38 90 76 114 T152 106" fill="none" stroke="#15803d" stroke-width="4"/><rect x="38" y="62" width="58" height="22" rx="6" fill="#ef4444"/><path d="M78 62 l10-14 h20 l8 14z" fill="#f97316"/><rect x="84" y="51" width="13" height="10" rx="2" fill="#bae6fd"/><circle cx="52" cy="90" r="13" fill="#1f2937"/><circle cx="52" cy="90" r="5.5" fill="#d1d5db"/><circle cx="100" cy="88" r="13" fill="#1f2937"/><circle cx="100" cy="88" r="5.5" fill="#d1d5db"/><circle cx="128" cy="34" r="11" fill="#facc15"/><circle cx="128" cy="34" r="6.5" fill="none" stroke="#b45309" stroke-width="3"/><circle cx="24" cy="26" r="8" fill="#fef08a"/>'] },
  { slug:"trap-dash", name:"Trap Dash", cat:"arcade", trending:true, cover:true, credit:"Original — AwaisGames",
    how:"Run with the arrow keys and jump with Space through 5 castle halls — but the level cheats: bridges vanish, spikes pop up and even the exit door runs away. Reach the door!",
    art:["#57534e","#292524",'<rect x="98" y="34" width="42" height="84" rx="4" fill="#78716c"/><path d="M98 118 v-42 a21 21 0 0 1 42 0 v42z" fill="#44403c"/><circle cx="131" cy="80" r="3.4" fill="#facc15"/><path d="M98 34 h42 M104 34 v-10 M119 34 v-10 M134 34 v-10" stroke="#78716c" stroke-width="6"/><rect x="34" y="86" width="20" height="26" rx="5" fill="#3b82f6"/><circle cx="44" cy="76" r="10" fill="#fbbf24"/><circle cx="41" cy="74" r="2.2" fill="#1f2937"/><circle cx="48" cy="74" r="2.2" fill="#1f2937"/><path d="M14 132 l7-16 7 16zM32 132 l7-16 7 16zM50 132 l7-16 7 16zM68 132 l7-16 7 16z" fill="#d6d3d1"/><rect x="0" y="132" width="152" height="20" fill="#44403c"/><path d="M14 60 h34" stroke="#a8a29e" stroke-width="5" stroke-dasharray="7 6"/>'] },
  { slug:"color-territory", name:"Color Territory", cat:"puzzle", trending:true, cover:true, credit:"Original — AwaisGames",
    how:"Steer with arrows, WASD or swipe. Leave your zone to draw a glowing trail, then return home to claim everything inside your loop — cross a rival's trail to knock them out. Biggest territory in 120 seconds wins!",
    art:["#111827","#1f2937",'<rect x="14" y="14" width="124" height="124" rx="10" fill="#1f2937"/><path d="M14 96 h60 v42 H14z" fill="#22c55e" opacity=".85"/><path d="M92 14 h46 v52 H92z" fill="#ef4444" opacity=".85"/><path d="M96 92 h42 v46 H96z" fill="#3b82f6" opacity=".85"/><path d="M74 96 V58 H96" fill="none" stroke="#4ade80" stroke-width="5" stroke-linecap="round"/><rect x="66" y="90" width="13" height="13" rx="3" fill="#bbf7d0"/><circle cx="112" cy="112" r="6" fill="#facc15"/><path d="M14 66 h124 M66 14 v124" stroke="#374151" stroke-width="2"/>'] },
  { slug:"block-fit-puzzle", name:"Block Fit Puzzle", cat:"puzzle", trending:true, cover:true, credit:"Original — AwaisGames",
    how:"Drag the chunky pieces onto the 8x8 board. Fill a full row or column to blast it clear — multi-line combos score big. The game ends when no piece fits anywhere!",
    art:["#7c3aed","#4c1d95",'<rect x="18" y="14" width="116" height="116" rx="10" fill="#2e1065"/><g><rect x="26" y="22" width="22" height="22" rx="4" fill="#ef4444"/><rect x="52" y="22" width="22" height="22" rx="4" fill="#312e81"/><rect x="78" y="22" width="22" height="22" rx="4" fill="#facc15"/><rect x="104" y="22" width="22" height="22" rx="4" fill="#312e81"/><rect x="26" y="48" width="22" height="22" rx="4" fill="#312e81"/><rect x="52" y="48" width="22" height="22" rx="4" fill="#38bdf8"/><rect x="78" y="48" width="22" height="22" rx="4" fill="#38bdf8"/><rect x="104" y="48" width="22" height="22" rx="4" fill="#312e81"/><rect x="26" y="74" width="22" height="22" rx="4" fill="#4ade80"/><rect x="52" y="74" width="22" height="22" rx="4" fill="#4ade80"/><rect x="78" y="74" width="22" height="22" rx="4" fill="#312e81"/><rect x="104" y="74" width="22" height="22" rx="4" fill="#f472b6"/></g><path d="M30 112 h96" stroke="#facc15" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 10"/><rect x="56" y="100" width="22" height="22" rx="4" fill="#fb923c"/><rect x="78" y="100" width="22" height="22" rx="4" fill="#fb923c"/><rect x="78" y="78" width="22" height="22" rx="4" fill="#fb923c" opacity="0"/>'] },
];

const CATEGORIES = [
  { id:"all", label:"All Games" },
  { id:"trending", label:"🔥 Trending" },
  { id:"3d", label:"3D Games" },
  { id:"puzzle", label:"Puzzle" },
  { id:"racing", label:"Racing & Cars" },
  { id:"arcade", label:"Classic Arcade" },
  { id:"board", label:"Board Games" },
  { id:"2player", label:"2 Player" },
];
const CAT_LABEL = { puzzle:"Puzzle", racing:"Racing", arcade:"Arcade", "2player":"2 Player", "3d":"3D", board:"Board" };
const SECTIONS = [
  { id:"trending", title:"Trending Now", sub:"Most played this week" },
  { id:"3d", title:"3D Games", sub:"Real 3D, right in your browser" },
  { id:"puzzle", title:"Puzzle Games", sub:"Think it through" },
  { id:"racing", title:"Racing & Cars", sub:"Full speed ahead" },
  { id:"arcade", title:"Classic Arcade", sub:"Old-school favourites" },
  { id:"board", title:"Board Games", sub:"Timeless table classics" },
  { id:"2player", title:"2 Player — Same Device", sub:"Grab a friend" },
];

function tileArt(g){
  return `<svg viewBox="0 0 152 152" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="152" height="152" fill="${g.art[0]}"/>${g.art[2]}</svg>`;
}
function tileHTML(g){
  return `<button class="tile${g.big ? " big" : ""}" data-slug="${g.slug}" aria-label="Play ${g.name}">
    <span class="tile-art">${tileArt(g)}${g.cover ? `<img class="tile-cover" src="covers/${g.slug}.jpg" alt="" loading="lazy" onerror="this.remove()">` : ""}
    ${g.trending ? '<span class="tile-badge">Hot</span>' : ""}
    <span class="tile-play"><svg viewBox="0 0 24 24"><path d="M6 3l16 9-16 9z" fill="currentColor"/></svg>Play</span></span>
    <span class="tile-name">${g.name}</span>
  </button>`;
}

const sectionsEl = document.getElementById("sections");
const chipsEl = document.getElementById("chips");
const searchEl = document.getElementById("search");
const noResultsEl = document.getElementById("noResults");
document.getElementById("gameCount").textContent = GAMES.length + " games";

let activeCat = "all";
CATEGORIES.forEach(c => {
  const b = document.createElement("button");
  b.className = "chip" + (c.id === "all" ? " active" : "");
  b.textContent = c.label; b.dataset.cat = c.id;
  b.addEventListener("click", () => {
    activeCat = c.id;
    chipsEl.querySelectorAll(".chip").forEach(x => x.classList.toggle("active", x === b));
    render();
  });
  chipsEl.appendChild(b);
});
searchEl.addEventListener("input", render);

function matches(g){
  const q = searchEl.value.trim().toLowerCase();
  if (q && !(g.name.toLowerCase().includes(q) || g.cat.includes(q) || CAT_LABEL[g.cat].toLowerCase().includes(q))) return false;
  if (activeCat === "all") return true;
  if (activeCat === "trending") return !!g.trending;
  return g.cat === activeCat;
}

function render(){
  const q = searchEl.value.trim();
  const filtered = GAMES.filter(matches);
  noResultsEl.hidden = filtered.length > 0;
  if (activeCat !== "all" || q){
    sectionsEl.innerHTML = filtered.length
      ? `<section class="section"><div class="section-head"><h2>${q ? "Search results" : CATEGORIES.find(c=>c.id===activeCat).label.replace(/^🔥 /,"")}</h2><span>${filtered.length} game${filtered.length!==1?"s":""}</span></div><div class="grid">${filtered.map(tileHTML).join("")}</div></section>`
      : "";
  } else {
    sectionsEl.innerHTML = SECTIONS.map(s => {
      const list = s.id === "trending" ? GAMES.filter(g => g.trending) : GAMES.filter(g => g.cat === s.id);
      if (!list.length) return "";
      return `<section class="section"><div class="section-head"><h2>${s.title}</h2><span>${s.sub}</span></div><div class="grid">${list.map(tileHTML).join("")}</div></section>`;
    }).join("");
  }
  sectionsEl.querySelectorAll(".tile").forEach(t =>
    t.addEventListener("click", () => openGame(t.dataset.slug)));
}
render();

/* Player */
const player = document.getElementById("player");
const frame = document.getElementById("playerFrame");
let current = null;
function openGame(slug){
  const g = GAMES.find(x => x.slug === slug);
  if (!g) return;
  current = g;
  document.getElementById("playerTitle").textContent = g.name;
  document.getElementById("playerHow").textContent = g.how;
  document.getElementById("playerCredit").textContent = g.credit || CREDIT;
  frame.src = `games/${g.slug}/index.html`;
  player.hidden = false;
  document.body.style.overflow = "hidden";
}
function closeGame(){
  player.hidden = true;
  frame.src = "about:blank";
  document.body.style.overflow = "";
  current = null;
}
document.getElementById("btnBack").addEventListener("click", closeGame);
document.getElementById("btnRestart").addEventListener("click", () => { if (current) frame.src = `games/${current.slug}/index.html`; });
document.getElementById("btnFull").addEventListener("click", () => {
  const wrap = document.querySelector(".player-frame-wrap");
  if (document.fullscreenElement) document.exitFullscreen();
  else if (wrap.requestFullscreen) wrap.requestFullscreen();
});
document.addEventListener("keydown", e => { if (e.key === "Escape" && !player.hidden) closeGame(); });

/* Deep link: ?q= from search engines / shared links */
const params = new URLSearchParams(location.search);
if (params.get("q")) { searchEl.value = params.get("q"); render(); }
if (params.get("play")) openGame(params.get("play"));
