import { getDB } from '../data/database';
import characters from '../data/characters';
import axios from 'axios';

const API_URL = "https://api.cloudflare.com/client/v4/accounts/b2610a85779cfaa6bf5ede2ffe67414b/ai/run/@cf/meta/llama-3.1-70b-instruct"

const API_TOKEN = "YJs2PB1IXGyZvkg4bFbNoZs3i0y_aOpLHmyFADzU"

// Save message
export const saveMessage = async (characterId, sender, message) => {
  const db = await getDB();
  const timestamp = new Date().toISOString();

  await db.executeSql(
    `INSERT INTO messages (characterId, sender, message, timestamp) VALUES (?, ?, ?, ?)`,
    [characterId, sender, message, timestamp]
  );
};

export const getMessages = async (characterId) => {
  const db = await getDB();
  const [results] = await db.executeSql(
    `SELECT * FROM messages WHERE characterId = ? ORDER BY id ASC`,
    [characterId]
  );

  const rows = results.rows;
  let messages = [];
  for (let i = 0; i < rows.length; i++) {
    messages.push(rows.item(i));
  }
  console.log("Fetched from DB:", messages); // debug log
  return messages;
};


// Send message to AI with system prompt
export const sendMessageToAI = async (
  characterId,
  userMessage
) => {
  // Save user message
  await saveMessage(characterId, 'user', userMessage);
  const character = characters.find(c => c.id === characterId);
  
  // Fetch previous messages for memory
  const previousMessages = await getMessages(characterId);

  // Convert DB messages to API message format
  const parsedMessages = previousMessages.map(m => ({
    role: m.sender === 'user' ? 'user' : character.name.toLocaleLowerCase(),
    content: m.message
  }));

  // Build API payload
  const apiMessages = [
    {
      role: "system",
      content: `You are a ${character?.name?.toLocaleLowerCase()}, acting as a ${character?.behavior} character. Provide short and meaningful responses.`
    },
    ...parsedMessages
  ];
  
  try {
    const response = await axios.post(
      API_URL,
      { messages: apiMessages, max_tokens: 260 },
      {
        headers: {
          Authorization: `Bearer ${API_TOKEN}`,
          'Content-Type': 'application/json',
        },
      }
    );

    
    const aiReply = response.data.result.response || 'No response from AI';

    // Save AI reply
    await saveMessage(characterId, 'ai', aiReply);

    return aiReply;
  } catch (error) {
    console.error(
      'Error calling AI API:',
      error.response ? error.response.data : error.message
    );
    throw new Error('Failed to get response from AI');
  }
};
