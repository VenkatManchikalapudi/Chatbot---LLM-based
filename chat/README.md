# LLM-Based Chatbot

A modern web-based chatbot application powered by OpenAI's LLM API. This project features a clean, responsive UI built with vanilla HTML/CSS/JavaScript and a Node.js/Express backend.

## Features

- 🤖 **LLM-Powered Conversations**: Uses OpenAI's GPT models for intelligent, context-aware responses
- 💬 **Real-time Chat Interface**: Clean, modern chat UI with message history
- 🎨 **Responsive Design**: Works seamlessly on desktop and mobile devices
- 🔄 **Conversation Memory**: Maintains context throughout the conversation
- ⚡ **Fast & Lightweight**: Minimal dependencies, fast response times

## Prerequisites

- Node.js (v14 or higher)
- npm (Node Package Manager)
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

## Installation

1. Clone the repository:
```bash
git clone https://github.com/VenkatManchikalapudi/Chatbot---LLM-based.git
cd Chatbot---LLM-based/chat
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the `chat` directory:
```bash
touch .env
```

4. Add your OpenAI API key to the `.env` file:
```
OPENAI_API_KEY=your_api_key_here
```

## Running the Application

1. Start the server:
```bash
npm run dev
```

2. Open your browser and navigate to:
```
http://localhost:3000
```

3. Start chatting! Type your message and press Enter or click Send.

## Project Structure

```
chat/
├── index.html      # Frontend HTML
├── script.js       # Frontend JavaScript (chat UI logic)
├── style.css       # Styling
├── server.js       # Node.js/Express backend server
├── package.json    # Dependencies and scripts
├── .env            # Environment variables (not in git)
├── .gitignore      # Git ignore rules
└── README.md       # This file
```

## Technologies Used

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **LLM API**: OpenAI GPT-4o-mini
- **Package Management**: npm

## Configuration

The chatbot uses OpenAI's `gpt-4o-mini` model by default. You can modify the model in `server.js`:

```javascript
model: "gpt-4o-mini",  // Change to gpt-4, gpt-3.5-turbo, etc.
```

## API Endpoints

- `POST /api/chat` - Send a message and receive LLM response
  - Request body: `{ message: string, history: array }`
  - Response: `{ reply: string }`

## Security Notes

- Never commit your `.env` file to version control
- Keep your OpenAI API key secure and private
- The `.env` file is already excluded via `.gitignore`

## Troubleshooting

**Error: Invalid API key**
- Make sure your `.env` file contains a valid OpenAI API key
- Check that the key is correctly formatted (no extra spaces or quotes)

**Port already in use**
- Change the port in `server.js` (default is 3000)
- Or stop the process using port 3000

**CORS errors**
- The server is configured to allow requests from `http://localhost:3000`
- If accessing from a different origin, update CORS settings in `server.js`

## License

This project is open source and available for personal and educational use.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Author

Venkat Manchikalapudi

