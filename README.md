# Orbit

Orbit is an AI-powered productivity and project management workspace designed for modern engineering and creative teams. Built with Next.js and integrated with Google Gemini, Orbit combines intuitive task management, project organization, note-taking, and conversational AI assistance into a cohesive, fast, and polished interface.

## ✨ Features

- **Dashboard**: Overview of your workspace stats, recent activity, and quick navigation.
- **Projects**: Organize work streams and group related tasks.
- **Tasks**: Create, filter (All, Pending, Completed), toggle status, assign priorities, and manage tasks with local persistence.
- **Notes**: Capture ideas, meeting minutes, and quick thoughts.
- **AI Assistant**: Conversational workspace companion powered by Google Gemini (`gemini-3.5-flash-lite`) supporting real-time prompts, loading states, and chat history management.

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Library**: [React 19](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **AI SDK**: [@google/genai](https://www.npmjs.com/package/@google/genai)

## 📦 Persistence & Storage

Orbit is designed to run completely client-side without requiring a backend database or authentication setup. All workspace data (tasks, projects, notes) is automatically persisted using browser `localStorage`.

## 🤖 Gemini API Integration

The AI Assistant communicates via a secure Next.js server-side API route (`/api/ai`) which validates incoming prompts and interacts directly with Google's Gemini SDK (`@google/genai`) using the `gemini-3.5-flash-lite` model.

## 🚀 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (v18+) installed.

### Installation

1. Clone the repository and navigate to the project directory:
   ```bash
   cd ai-workspace
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   Create a `.env.local` file in the root directory and add your Google Gemini API key:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📸 Screenshots & Demo

> **[Placeholder: Screenshots of Dashboard, Tasks, and AI Assistant]**

> **[Placeholder: Demo Video / GIF]**

## 📄 License

This project is licensed under the MIT License.
