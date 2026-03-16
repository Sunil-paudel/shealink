# SHEA Link

Official student and parent portal for SHEA (Skyline Higher Education Academy), specializing in AI and Cybersecurity.

## Tech Stack
- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS + ShadCN UI
- **AI:** Genkit + Gemini 2.5 Flash-Lite
- **Architecture:** 3-Layer Intelligent Cascade (Regex -> Semantic -> LLM)

## Pushing to GitHub
If you encounter "Authentication failed" or "Password authentication is not supported," follow these steps:

1. **Generate a PAT:** Go to GitHub [Settings > Developer Settings > Personal Access Tokens](https://github.com/settings/tokens) and create a "Classic" token with the `repo` scope.
2. **Use the Token:** When `git push` asks for a password, paste your **Personal Access Token** instead of your account password.
3. **Username:** Ensure you use your GitHub username (`Sunil-paudel`).

## Getting Started
To start the development server:
```bash
npm run dev
```

To start Genkit for AI testing:
```bash
npm run genkit:dev
```
