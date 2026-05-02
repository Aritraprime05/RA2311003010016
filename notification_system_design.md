# Notification System Design

This project can use a simple notification system after tasks are selected.

## Basic Idea

When the scheduler selects maintenance tasks for a depot, the backend can send a notification to the depot manager.

## Flow

1. Scheduler selects tasks using dynamic programming.
2. Backend creates a notification message.
3. Notification service sends the message by email, SMS, or app notification.
4. Failed notifications can be retried once.

## Example Notification

```json
{
  "depotId": 1,
  "message": "Maintenance tasks selected for Depot A. Total impact: 100"
}
```

## Notes

- Keep notification sending separate from task selection logic.
- Store failed notifications if needed later.
- For this assignment, only the design is described.
