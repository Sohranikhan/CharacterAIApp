// useChat.js
import { useEffect, useState } from 'react';
import { initDB } from '../data/database';
import { getMessages, sendMessageToAI } from '../service/chatService';

export const useChat = (characterId) => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  // Initialize DB and load messages
useEffect(() => {
  const load = async () => {
    console.log("Initializing DB...");
    await initDB();
    const msgs = await getMessages(characterId);
    console.log("Loaded messages:", msgs);
    setMessages(msgs);
    setLoading(false);
  };
  load();
}, [characterId]);


const sendMessage = async (text) => {
  if (!text.trim()) return;

  // 1. Immediately add user message to state (optimistic UI)
  const newMessage = {
    id: Date.now(), // temporary ID
    sender: 'user',
    message: text,
  };
  setMessages((prev) => [...prev, newMessage]);

  // 2. Save + send to AI (will also save AI response)
  try {
    await sendMessageToAI(characterId, text);

    // 3. Reload from DB to include AI reply
    const updatedMsgs = await getMessages(characterId);
    setMessages(updatedMsgs);
  } catch (err) {
    console.error(err);
  }
};


  return { messages, loading, sendMessage };
};
