# Contributing

Contributions, bug reports, and Ghost compatibility improvements are welcome!

## Development Workflow

1. Fork and clone the repository into your local Ghost installation's `content/themes/editorial-journal` folder (or symlink it).
2. Restart Ghost or upload a test `.zip` built with:
   ```bash
   ./scripts/package.sh
   ```
3. Validate compatibility against Ghost's official validator before opening a pull request:
   ```bash
   npx gscan .
   ```
4. Ensure no third-party tracking scripts or external font CDNs are introduced.
