# Content Creator OS

An AI-powered platform for generating, managing, and publishing professional content across multiple platforms.

---

## Vision

Content Creator OS is being built as a personal AI-powered content operating system.

The long-term goal is to transform ideas into high-quality content with AI assistance while keeping the creator in control of the publishing workflow.

---

## Current Status

**Current Phase:** Phase 2 – AI-Assisted Content Generation

**Latest Release:** v0.1.1-alpha

---

## Implemented Features

### Capability 1 – LinkedIn Publishing

- Create LinkedIn posts
- Publish using LinkedIn Share URL
- Human-in-the-loop publishing workflow
- Desktop publishing support

---

### Dashboard

- Publish statistics
- Recent activity
- Publish history
- Pagination

---

### Storage

- Local JSON storage
- Vercel Blob storage
- Storage provider abstraction

---

### Engineering

- GitHub Actions
- Automated Dependabot triage
- Dependency governance
- Semantic Versioning
- Release Management

---

## Technology Stack

### Frontend

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS

### Testing

- Jest
- Playwright

### Storage

- Local JSON
- Vercel Blob

### Deployment

- Vercel

---

## Roadmap

### ✅ Phase 0

- Project Foundation

### ✅ Phase 1

- LinkedIn Publishing
- Dashboard
- Storage
- Engineering Governance

### 🚧 Phase 2

- AI Content Generation
- Draft Management
- LLM Metrics
- Observability

---

## Documentation

Project documentation is maintained separately.

- Architecture
- Roadmap
- ADRs
- Milestones
- Retrospectives
- Development Playbooks

Refer to the **docs** repository.

---

## Development

This project now requires Node.js `22.22.2+`, `24.15.0+`, or `26+` because the repo depends on `npm@12`.

```bash
npm install

npm run dev
```

Open

http://localhost:3000

---

## Testing

Unit Tests

```bash
npm test
```

End-to-End Tests

```bash
npm run test:e2e
```

Coverage

```bash
npm run test:coverage
```

---

## Releases

| Version      | Description                                      |
| ------------ | ------------------------------------------------ |
| v0.0.1       | Project Foundation                               |
| v0.1.0-alpha | LinkedIn Publishing                              |
| v0.1.1-alpha | Engineering Productivity & Dependency Governance |

---

## License

MIT
