# AI Feedback Spec (Daily Summary)

## Purpose
Generate a short daily feedback for a user's habit check-ins.
Output should be: short点评 + suggestion.

## Input (from server to AI provider)
- userId
- date (YYYY-MM-DD)
- timezone
- habits: list of { name, targetFrequency, checkedToday, streak, totalCount }
- todaySummary: optional free-text summary from user

## Output (expected from AI provider)
- shortComment: string (1-2 sentences)
- suggestion: string (1 sentence, actionable)

## Proposed Server Endpoint
POST /api/ai/daily-feedback

Request body:
{
  "date": "2026-03-31",
  "timezone": "Asia/Shanghai",
  "habits": [
    {
      "id": "uuid",
      "name": "Read 20 minutes",
      "targetFrequency": "daily",
      "checkedToday": true,
      "streak": 5,
      "totalCount": 18
    }
  ],
  "todaySummary": "Optional user note"
}

Response body:
{
  "shortComment": "Great consistency today — you kept your reading streak alive.",
  "suggestion": "Consider setting a fixed time window to make it even easier tomorrow."
}

## Storage (optional)
Table: ai_feedback
- id (uuid)
- user_id
- date
- short_comment
- suggestion
- created_at
