# Anvaya 🪶

**Anvaya** is a modern, AI-powered grammar enhancement and translation platform. It seamlessly refines text and bridges language gaps using intelligent processing.

---

## 🚀 Live Demo
You can try the live application here: **[Anvaya on Vercel](https://anvaya-ai.vercel.app/)**

## ✨ Features
* **Grammar Enhancement:** Automatically detects and corrects grammatical errors while improving sentence structure.
* **Smart Translation:** Translates text across multiple languages with high contextual accuracy.
* **Serverless Architecture:** Fast, secure, and infinitely scalable backend using Vercel Serverless Functions.
* **Secure API Integration:** AI requests are handled securely via OpenRouter without exposing private keys to the frontend.

## 🛠️ Tech Stack
* **Frontend:** HTML, CSS, Vanilla JavaScript
* **Backend:** Node.js (Vercel Serverless Functions)
* **AI Provider:** OpenRouter API
* **Deployment:** Vercel

## 💻 Running Locally

To run Anvaya on your own machine, follow these steps:

### 1. Clone the repository
\`\`\`bash
git clone https://github.com/MohitKSharma2174/Anvaya.git
cd anvaya
\`\`\`

### 2. Set up Environment Variables
Create a file named \`.env.local\` in the root directory and add your OpenRouter API key:
\`\`\`env
OPENAI_API_KEY=your_openrouter_api_key_here
\`\`\`

### 3. Run the Development Server
Use the Vercel CLI to spin up the local environment:
\`\`\`bash
vercel dev
\`\`\`
The application will be running at \`http://localhost:3000\`.

## 🌐 Deployment
This project is configured for seamless deployment on Vercel. 
To deploy a new version to production, simply push to the main branch or run:
\`\`\`bash
vercel --prod
\`\`\`