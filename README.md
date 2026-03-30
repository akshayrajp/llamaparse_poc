# LlamaParse Medical Document Extraction POC

A proof of concept demonstrating [LlamaParse](https://docs.cloud.llamaindex.ai/) for extracting structured data from cardiac implantable electronic device (pacemaker/ICD) transmission reports in PDF format.

## Overview

This project uses LlamaParse's extraction API to OCR and parse medical device PDF reports, returning structured data with 45+ fields covering battery status, pacing parameters, lead impedance, therapy settings, and arrhythmia episode counts.

## Prerequisites

- [Node.js](https://nodejs.org/) (ES2020+)
- [pnpm](https://pnpm.io/) (recommended) or npm
- A [LlamaCloud API key](https://cloud.llamaindex.ai/)

## Setup

1. Clone the repository:

   ```bash
   git clone <repo-url>
   cd llama_parse
   ```

2. Install dependencies:

   ```bash
   pnpm install
   ```

3. Create a `.env` file from the example:

   ```bash
   cp .env.example .env
   ```

4. Add your API key to `.env`:

   ```
   LLAMA_CLOUD_API_KEY=<your-api-key>
   ```

## Usage

### Development

```bash
pnpm dev
```

### Build and run

```bash
pnpm build
pnpm start
```

## Configuration

The extraction behavior can be configured in `src/index.ts`:

| Option                | Default       | Description                              |
| --------------------- | ------------- | ---------------------------------------- |
| `extraction_mode`     | `BALANCED`    | `FAST`, `BALANCED`, `MULTIMODAL`, `PREMIUM` |
| `page_range`          | `1-25`        | Pages to process                         |
| `high_resolution_mode`| `true`        | Higher quality OCR                       |

## Tech Stack

- TypeScript / Node.js
- [@llamaindex/llama-cloud](https://www.npmjs.com/package/@llamaindex/llama-cloud) — LlamaParse SDK
- dotenv — environment variable management
