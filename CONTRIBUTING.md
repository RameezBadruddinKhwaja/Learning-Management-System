# Contributing to LMS

Thank you for your interest in contributing to our Learning Management System! This document provides guidelines and steps for contributing.

## Code of Conduct

By participating in this project, you agree to abide by our Code of Conduct. Please be respectful and constructive in all interactions.

## How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported in Issues
2. If not, create a new issue with:
   - Clear, descriptive title
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable
   - Environment details (OS, browser, etc.)

### Suggesting Features

1. Check if the feature has been suggested in Issues
2. Create a new issue describing:
   - The problem it solves
   - Proposed solution
   - Alternative solutions considered
   - Additional context

### Pull Requests

1. **Fork and Clone**
   ```bash
   git clone https://github.com/YOUR-USERNAME/Learning-Management-System.git
   cd Learning-Management-System
   ```

2. **Create a Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make Changes**
   - Write clean, readable code
   - Follow existing code style
   - Add comments where necessary
   - Update documentation if needed

4. **Test Your Changes**
   ```bash
   npm run lint
   npm run type-check
   npm run build
   ```

5. **Commit**
   ```bash
   git add .
   git commit -m "feat: add your feature description"
   ```

   Use conventional commits:
   - `feat:` - New feature
   - `fix:` - Bug fix
   - `docs:` - Documentation changes
   - `style:` - Code style changes (formatting, etc.)
   - `refactor:` - Code refactoring
   - `test:` - Adding tests
   - `chore:` - Maintenance tasks

6. **Push and Create PR**
   ```bash
   git push origin feature/your-feature-name
   ```

   Then create a Pull Request on GitHub.

### Code Style

- Use TypeScript for type safety
- Follow existing file structure
- Use Tailwind CSS for styling
- Use Shadcn UI components when possible
- Write meaningful variable and function names
- Keep functions small and focused
- Add JSDoc comments for complex functions

### Testing

- Test your changes thoroughly
- Add unit tests for new utilities
- Test on different screen sizes
- Verify accessibility

## Development Setup

See README.md for detailed setup instructions.

## Project Structure

```
├── app/          # Next.js pages and API routes
├── components/   # React components
├── lib/          # Utilities and configurations
├── types/        # TypeScript types
├── ai-service/   # Python AI microservice
└── public/       # Static assets
```

## Questions?

Feel free to open an issue for questions or reach out to the maintainers.

Thank you for contributing! 🎉
