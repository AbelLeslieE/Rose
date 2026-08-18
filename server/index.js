import 'dotenv/config';
import express from 'express';
import { createServer } from 'node:http';
import { Server } from 'socket.io';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from '@supabase/supabase-js';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, { cors: { origin: process.env.CLIENT_ORIGIN?.split(',') || '*' } });
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT || 3001);
const required = ['FRIENDS_ROOM_CODE', 'FRIENDS_PASSWORD', 'HER_PRIVATE_CODE', 'ADMIN_PASSWORD'];
const config = Object.fromEntries(required.map((key) => [key, process.env[key] || 'demo-only-change-me']));
const supabase = process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY ? createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY) : null;

const state = { phase: 'lobby', question: 0, reveal: false, response: null, herMessage: null, participants: new Map(), answers: new Map() };
const publicState = () => {
  const participants = [...new Map([...state.participants.values()].filter((p) => p.role === 'friend').map((p) => [p.participantId, p])).values()].map((participant) => ({ ...participant, answerCount: [...state.answers.values()].filter((answer) => answer.participantId === participant.participantId).length }));
  const voters = [...new Map([...state.participants.values()].filter((p) => p.role === 'friend' || p.role === 'host').map((p) => [p.participantId, p])).values()];
  const answers = Object.fromEntries([...state.answers.entries()].filter(([key]) => key.startsWith(`${state.question}:`)).map(([, answer]) => [answer.participantId, answer]));
  return { phase: state.phase, question: state.question, reveal: state.reveal, response: state.response, herMessage: state.herMessage, herConnected: [...state.participants.values()].some((participant) => participant.role === 'her'), participants, answers, voteCount: Object.keys(answers).length, voterCount: voters.length };
};
const emitState = () => io.emit('session:state', publicState());

io.on('connection', (socket) => {
  socket.emit('session:state', publicState());
  const register = (role, data) => {
    const participantId = data.participantId || socket.id;
    state.participants.set(socket.id, { participantId, name: data.name || (role === 'her' ? 'Her' : 'Host'), role });
    socket.data.role = role; socket.data.participantId = participantId; socket.data.name = data.name;
    socket.emit('auth:success', { role, participantId }); emitState();
  };
  socket.on('auth:friends', (data) => {
    if (data.roomCode !== config.FRIENDS_ROOM_CODE || data.password !== config.FRIENDS_PASSWORD) return socket.emit('auth:error', 'The room code or password is not correct.');
    register('friend', data);
  });
  socket.on('auth:her', (data) => {
    if (data.code !== config.HER_PRIVATE_CODE) return socket.emit('auth:error', 'That private code is not correct.');
    register('her', data);
  });
  socket.on('auth:host', (data) => {
    if (data.password !== config.ADMIN_PASSWORD) return socket.emit('auth:error', 'That host password is not correct.');
    register('host', data);
  });
  socket.on('vote:submit', ({ question, option }) => {
    if (!['friend', 'host'].includes(socket.data.role) || state.reveal || state.phase !== 'quiz' || question !== state.question) return;
    const key = `${question}:${socket.data.participantId}`;
    if (state.answers.has(key)) return socket.emit('vote:error', 'Your vote has already been recorded.');
    state.answers.set(key, { participantId: socket.data.participantId, name: socket.data.name, option, timestamp: Date.now() });
    const voters = [...new Map([...state.participants.values()].filter((p) => p.role === 'friend' || p.role === 'host').map((p) => [p.participantId, p])).values()];
    const votes = voters.filter((voter) => state.answers.has(`${question}:${voter.participantId}`));
    if (voters.length > 0 && votes.length >= voters.length) state.reveal = true;
    emitState();
  });
  socket.on('host:action', ({ action }) => {
    if (socket.data.role !== 'host') return;
    if (action === 'start') { state.phase = 'quiz'; state.question = 0; state.reveal = false; }
    if (action === 'reveal') state.reveal = true;
    if (action === 'next') { if (state.question >= 7) state.phase = 'waiting'; else { state.question += 1; state.reveal = false; } }
    if (action === 'waiting') state.phase = 'waiting';
    if (action === 'reset') {
      state.phase = 'lobby'; state.question = 0; state.reveal = false; state.response = null; state.herMessage = null;
      state.answers.clear(); state.participants.clear();
      for (const connectedSocket of io.sockets.sockets.values()) { connectedSocket.data.role = undefined; connectedSocket.data.participantId = undefined; connectedSocket.data.name = undefined; }
      io.emit('session:reset');
    }
    emitState();
  });
  socket.on('proposal:response', ({ response }) => {
    if (socket.data.role !== 'her' || !['YES', 'NO'].includes(response)) return;
    state.response = response; state.phase = 'complete'; emitState();
  });
  socket.on('her:message', async ({ message }) => {
    if (socket.data.role !== 'her' || typeof message !== 'string') return;
    const content = message.trim().slice(0, 1000);
    if (!content) return;
    state.herMessage = content;
    if (supabase) await supabase.from('love_notes').insert({ content });
    emitState();
  });
  socket.on('disconnect', () => { state.participants.delete(socket.id); emitState(); });
});

app.use(express.static(path.resolve(__dirname, '../dist')));
app.get('*', (_req, res) => res.sendFile(path.resolve(__dirname, '../dist/index.html')));
httpServer.listen(port, () => console.log(`Rose After Dark is ready on :${port}`));
