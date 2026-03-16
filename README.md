# SHEA Link

Official student and parent portal for **SHEA (Skyline Higher Education Academy)**, a premier Higher Secondary institution specializing in AI and Cybersecurity.

## Pushing to GitHub (Authentication)

GitHub no longer supports password authentication. When you run `git push`, follow these steps:

1. **Username:** Enter your GitHub username (`Sunil-paudel`).
2. **Password:** Paste your **Personal Access Token (PAT)**. 
   - *Note: The characters will not appear as you paste.*
   - *Ensure you copied the full `github_pat_...` string.*

### If you get a "remote origin already exists" error:
If you need to update the remote URL to include your token for convenience (not recommended for public repos), you can run:
`git remote set-url origin https://<TOKEN>@github.com/Sunil-paudel/shealink.git`

## Tech Stack
- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS + ShadCN UI
- **AI:** Genkit + Gemini 2.5 Flash-Lite
- **Architecture:** 3-Layer Intelligent Cascade (Regex -> Semantic -> LLM)

## Getting Started
To start the development server:
```bash
npm run dev
```

To start Genkit for AI testing:
```bash
npm run genkit:dev
```
