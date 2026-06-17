# Agentic Forge - AI Research Copilot

## Overview
Welcome to **Agentic Forge**, a clean, minimalist generative AI-powered chatbot designed to search, analyze, and reason over machine learning papers, codebases, documentation, and the web. 

This repository integrates **Retriever-Augmented Generation (RAG)**, **LangChain.js**, **Next.js**, **OpenAI**, and **DataStax Astra Vector Database** into a high-performance single-page autonomous chat layout.

---

## Features
- **RAG Integration**: Leverages vector similarity search with AstraDB to fetch relevant context before answering.
- **Minimalist UI**: Modern, clean single-column responsive interface styled in light colors.
- **Interactive Suggestions**: Quick cards to initiate prompts about Attention mechanism, LoRA, and Flash Attention.
- **Embedded Sources**: Retained dynamic metadata (citations) displayed directly beneath assistant bubbles.

---

## Getting Started

### Prerequisites
- Node.js (Latest Version)
- OpenAI API Key
- DataStax Astra DB Account

### Set Up Environment Variables
Create a `.env` file in the project root:
```env
ASTRA_DB_API_ENDPOINT=<Your Astra DB API Endpoint>
ASTRA_DB_APPLICATION_TOKEN=<Your Astra Application Token>
ASTRA_DB_NAMESPACE=default
ASTRA_DB_COLLECTION=ml_research_papers
OPENAI_API_KEY=<Your OpenAI API Key>
```

### Installation & Execution
```bash
# Install dependencies
npm install

# Populate your AstraDB collection with scraped ML research data
npm run seed

# Run the development server
npm run dev
```
Access the application at `http://localhost:3000`.
