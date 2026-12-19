# Hospital Appointment Booking System - Contributing Guide

## Code of Conduct

Be respectful, inclusive, and professional in all interactions.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/your-username/hospital-booking.git`
3. Create a feature branch: `git checkout -b feature/amazing-feature`
4. Follow the setup instructions in README.md

## Development Workflow

### Backend Development

```bash
cd backend
npm run dev
```

- Follows Express.js best practices
- Uses middleware for auth, validation, error handling
- Controllers handle business logic
- Services handle data access

### Frontend Development

```bash
cd frontend
npm start
```

- React 18 with hooks and context API
- Tailwind CSS for styling
- React Router for navigation
- Axios for API calls

### Database Changes

1. Create migration script in `database/migrations/`
2. Add schema changes to `database/schema.sql`
3. Run: `npm run db:migrate`
4. Update seed data if needed: `npm run db:seed`

## Code Style

### JavaScript/Node.js

```javascript
// Use const/let, not var
const myVariable = 'value';

// Use arrow functions
const getData = async () => { };

// Use descriptive names
const getPatientAppointments = () => { };

// Add JSDoc comments
/**
 * Get patient appointments
 * @param {number} patientId - Patient ID
 * @returns {Promise<Array>} Appointments array
 */
```

### React

```javascript
// Functional components with hooks
export default function MyComponent() {
  const [state, setState] = useState(null);

  return (
    <div className="flex items-center">
      {/* JSX */}
    </div>
  );
}

// Use meaningful prop names
<Button onClick={handleClick} isLoading={loading} />
```

## Testing

### Backend Tests

```bash
# Run all tests
npm test

# Run specific test file
npm test -- validators.test.js

# Coverage report
npm run test:coverage
```

### Frontend Tests

```bash
npm test
```

### Test Standards

- Test file naming: `{feature}.test.js`
- Use descriptive test names
- Follow AAA pattern (Arrange, Act, Assert)
- Mock external dependencies

```javascript
describe('getAppointments', () => {
  it('should fetch appointments for patient', async () => {
    // Arrange
    const patientId = 1;
    
    // Act
    const result = await getAppointments(patientId);
    
    // Assert
    expect(result).toBeDefined();
  });
});
```

## Commit Messages

Follow conventional commits:

```
feat: add appointment rescheduling
fix: resolve doctor availability bug
docs: update API documentation
style: format code with prettier
refactor: extract utility functions
test: add unit tests for validation
```

## Pull Requests

1. Update documentation
2. Add/update tests
3. Ensure all tests pass: `npm test`
4. Run linter: `npm run lint`
5. Clear description of changes
6. Link related issues

PR Template:

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Related Issues
Closes #123

## Testing
- [ ] Tested locally
- [ ] Added tests
- [ ] All tests passing

## Screenshots (if applicable)
```

## Documentation

- Update README.md for user-facing changes
- Update API.md for endpoint changes
- Add JSDoc comments to functions
- Keep DEPLOYMENT.md current

## Performance Considerations

### Backend
- Use database indexes
- Implement pagination
- Add caching where appropriate
- Optimize queries

### Frontend
- Code splitting
- Lazy loading
- Image optimization
- Memoization for expensive components

## Security

- Never commit secrets/API keys
- Use environment variables
- Validate/sanitize all inputs
- Use prepared statements (already done)
- Keep dependencies updated

## Reporting Bugs

Use GitHub Issues with template:

```markdown
## Description
Clear description of the bug

## Steps to Reproduce
1. Step 1
2. Step 2

## Expected Behavior
What should happen

## Actual Behavior
What actually happens

## Environment
- Node version
- OS
- Browser (if frontend)
```

## Feature Requests

Use GitHub Discussions or Issues:

```markdown
## Use Case
Why is this feature needed?

## Proposed Solution
Your idea

## Alternatives Considered
Other approaches
```

## Local Development Setup

```bash
# Install dependencies
npm install

# Setup database
npm run db:migrate
npm run db:seed

# Run in development
npm run dev

# Run tests
npm test

# Check code quality
npm run lint
```

## Release Process

1. Update version in package.json
2. Update CHANGELOG.md
3. Create git tag
4. Push to main
5. Create GitHub release

## Resources

- [Express.js Best Practices](https://expressjs.com/en/advanced/best-practice-performance.html)
- [React Documentation](https://react.dev)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Tailwind CSS](https://tailwindcss.com)
- [Git Commit Convention](https://www.conventionalcommits.org/)

## Questions?

- Check existing issues/discussions
- Review documentation
- Ask in GitHub Discussions
- Email: dev@hospitalbooking.com

## Recognition

Contributors will be recognized in:
- CONTRIBUTORS.md
- Release notes
- GitHub contributors page

Thank you for contributing! 🎉
