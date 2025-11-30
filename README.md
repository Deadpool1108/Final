# New England Trail Finder

## Deployment
This project is ready to be deployed on Netlify or Vercel.
1. Upload files to GitHub.
2. Connect GitHub repo to Netlify/Vercel.
3. The site will work automatically (JSON is fetched relatively).

## Database Explanation
The project uses a relational structure (SQL) to organize hiking data.

### Entities
1. **States**: Represents the US states in New England.
   - Attributes: `state_id` (PK), `state_name`, `abbreviation`.
2. **Trails**: Represents individual hiking trails.
   - Attributes: `trail_id` (PK), `name`, `difficulty`, `length_miles`, `state_id` (FK).

### Relationships
- **One-to-Many**: One State can have Many Trails.
- We link them using a Foreign Key: `trails.state_id` links to `states.state_id`.

### Diagram
[States Table]  1  <---->  Many  [Trails Table]
(PK: state_id)                   (FK: state_id)