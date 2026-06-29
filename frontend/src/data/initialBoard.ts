import { Board } from '@/types/board';

/**
 * Initial board state with 5 fixed columns and dummy data
 */
export const initialBoard: Board = {
  id: 'board-1',
  columns: [
    {
      id: 'col-todo',
      title: 'To Do',
      cards: [
        {
          id: 'card-1',
          title: 'Design new landing page',
          details: 'Create mockups and wireframes for the landing page redesign',
          columnId: 'col-todo',
        },
        {
          id: 'card-2',
          title: 'Fix login bug',
          details: 'User login fails with specific email formats',
          columnId: 'col-todo',
        },
        {
          id: 'card-3',
          title: 'Setup database',
          details: 'Configure PostgreSQL for production',
          columnId: 'col-todo',
        },
      ],
    },
    {
      id: 'col-in-progress',
      title: 'In Progress',
      cards: [
        {
          id: 'card-4',
          title: 'Implement user authentication',
          details: 'Add OAuth2 and JWT token support',
          columnId: 'col-in-progress',
        },
        {
          id: 'card-5',
          title: 'Update API documentation',
          details: 'Add new endpoints to Swagger documentation',
          columnId: 'col-in-progress',
        },
      ],
    },
    {
      id: 'col-review',
      title: 'In Review',
      cards: [
        {
          id: 'card-6',
          title: 'Code review PR #124',
          details: 'Review pull request for dashboard refactor',
          columnId: 'col-review',
        },
      ],
    },
    {
      id: 'col-testing',
      title: 'Testing',
      cards: [
        {
          id: 'card-7',
          title: 'QA testing new features',
          details: 'Test all new features in staging environment',
          columnId: 'col-testing',
        },
        {
          id: 'card-8',
          title: 'Performance testing',
          details: 'Run load tests and optimize bottlenecks',
          columnId: 'col-testing',
        },
      ],
    },
    {
      id: 'col-done',
      title: 'Done',
      cards: [
        {
          id: 'card-9',
          title: 'Deploy v1.0.0',
          details: 'Release version 1.0.0 to production',
          columnId: 'col-done',
        },
        {
          id: 'card-10',
          title: 'Setup monitoring',
          details: 'Configure Datadog and alerting rules',
          columnId: 'col-done',
        },
      ],
    },
  ],
};
