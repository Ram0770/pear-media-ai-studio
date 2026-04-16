# Pear Media AI Studio

Pear Media AI Studio is a premium, production-ready AI web application that enables users to intelligently generate visual assets through dual text and image-based workflows, powered by Google Gemini 1.5 Flash and OpenAI (DALL-E).

## Features

*   **Creative Studio (Text Workflow)**: Draft basic prompts and enhance them dynamically into highly detailed, cinematic instructions via the Gemini API before generating 1024x1024 images using OpenAI's DALL-E.
*   **Style Lab (Image Workflow)**: Upload an image, extract its DNA (subject, styling, lighting, and palette) using the Gemini Vision API, and generate an entirely new, stylized variant automatically.
*   **Premium Design**: Features an incredibly sleek dark-mode custom-tailored layout styled with TailwindCSS containing glassmorphism panels, floating tab selectors, and micro-animations.

## Tech Stack

*   **Frontend Library**: React 19 (via Vite)
*   **Styling**: Tailwind CSS v3
*   **APIs**: Google Gemini (NLP & Vision), OpenAI (DALL-E)

## Setup Instructions

1.  **Clone the repository** (if applicable) or navigate into the directory.
2.  **Install Dependencies**: 
    ```bash
    npm install
    ```
3.  **Set Up Environment Variables**: 
    Create a `.env` file at the root of the project by copying the provided example:
    ```bash
    cp .env.example .env
    ```
    Ensure you insert your own API keys.
4.  **Start Development Server**:
    ```bash
    npm start
    ```
5.  Access the app on `http://localhost:5173/`.

*(Note: `npm start` is formally aliased to run the vite development server for standard execution).*

## Environment Variables

The project requires the following environment variables. Add them to a `.env` file at the root. Do NOT commit your API keys. Note: For Vite to load them, prefix them with `VITE_` or leave them as `REACT_APP_` if the custom `vite.config.js` script allows it.

```env
REACT_APP_GEMINI_API_KEY=your_gemini_api_key_here
REACT_APP_HUGGINGFACE_API_KEY=your_huggingface_api_key_here
```

## Screenshots

*(Insert Screenshots Here)*

*   **Creative Studio**: `screenshot-creative-studio.png`
*   **Style Lab**: `screenshot-style-lab.png`

## Deployment Steps

This application is ready to deploy on **Vercel**. 

1.  Push your code to a GitHub repository.
2.  Login to Vercel and import your project.
3.  Enter your Production Environment Variables (`REACT_APP_GEMINI_API_KEY` and `REACT_APP_OPENAI_API_KEY`) inside Vercel's settings tab.
4.  Leave the standard Vite configuration: Build Command (`npm run build`), Output Directory (`dist`). Then hit **Deploy**.
