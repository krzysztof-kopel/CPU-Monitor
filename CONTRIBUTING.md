# Contributing to CPU Monitor

Thank you for considering contributing to CPU Monitor! We welcome contributions of all kinds, including bug reports, feature requests, and code improvements.

## How to Report Issues

If you encounter a bug, please create an issue on GitHub with:
- A clear, descriptive title
- A detailed description of the issue
- Steps to reproduce the problem
- Expected vs. actual behavior
- Your system information (OS, Python version, Node version)
- Any relevant console logs or error messages

## Development Setup

1. Fork the repository on GitHub
2. Clone your fork locally:
   ```bash
   git clone https://github.com/yourusername/cpu-monitor.git
   cd cpu-monitor
   ```

3. Create a new branch for your feature:
   ```bash
   git checkout -b feature/your-feature-name
   ```

4. Set up the development environment:
   ```bash
   python -m venv .venv
   .venv\Scripts\activate
   pip install -e .
   
   cd client
   npm install
   ```

## Making Changes

- Keep commits atomic and focused on a single change
- Write clear, descriptive commit messages
- Test your changes thoroughly before submitting a PR
- For code changes, ensure they follow the existing code style
- For Python: Follow PEP 8 guidelines
- For TypeScript/React: Ensure `npm run lint` passes

## Submitting Changes

1. Push your changes to your fork
2. Submit a Pull Request on GitHub with:
   - A clear title and description
   - Reference to any related issues (e.g., "Fixes #123")
   - A summary of the changes made
   - Any breaking changes or migration notes

3. Address any feedback or requested changes from reviewers

## Code Quality

- Run linting before submitting PRs:
  ```bash
  cd client
  npm run lint
  ```

- Test your changes with the actual application
- Ensure no console errors or warnings

## Feature Requests

If you have a feature idea, please:
1. Check existing issues to avoid duplicates
2. Create a new issue with the `enhancement` label
3. Describe the feature and its use case
4. Provide examples or mockups if applicable

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

## Questions?

Feel free to open an issue with questions or reach out via GitHub discussions.

Thank you for contributing!

