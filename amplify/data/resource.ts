import { a, defineData, type ClientSchema } from '@aws-amplify/backend';

/**
 * Phase 1 data model (8 entities). Rules that matter:
 * - The `owner` of polls and comments is hidden from everyone but the owner,
 *   so "post without alias" stays anonymous. Public names are copied into
 *   authorAlias/authorColor when the author chooses to show them.
 * - Votes are private: only their owner can read them.
 * - Scores, streaks and alerts are written by server functions (milestone 4),
 *   never by the app.
 */
const schema = a.schema({
  Category: a.enum(['FASHION', 'FOOD', 'SHOPPING', 'TRAVEL', 'DESIGN', 'LIFE']),
  PollStatus: a.enum(['OPEN', 'CLOSED', 'CANCELLED', 'NO_RESULT']),
  Choice: a.enum(['YES', 'NO']),
  ModerationStatus: a.enum(['PENDING', 'APPROVED', 'HIDDEN', 'REMOVED']),
  ReportReason: a.enum(['CHILD_SAFETY', 'NO_CONSENT_PERSON', 'HARASSMENT', 'SEXUAL', 'VIOLENCE', 'SPAM', 'OTHER']),
  ReportTarget: a.enum(['POLL', 'COMMENT', 'USER']),
  ReportStatus: a.enum(['OPEN', 'RESOLVED', 'DISMISSED']),
  ScoreEventType: a.enum(['MATCH', 'MINORITY', 'SPLIT', 'COMEBACK', 'STREAK_RESET', 'NO_RESULT']),

  User: a
    .model({
      owner: a.string().authorization((allow) => [allow.owner().to(['read', 'delete'])]),
      alias: a.string().required(),
      avatarColor: a.string().required(),
      is13plus: a.boolean().required(),
      trendScore: a.integer().default(0).authorization((allow) => [allow.authenticated().to(['read'])]),
      currentStreak: a.integer().default(0).authorization((allow) => [allow.authenticated().to(['read'])]),
      bestStreak: a.integer().default(0).authorization((allow) => [allow.authenticated().to(['read'])]),
      alerts: a.integer().default(0).authorization((allow) => [allow.authenticated().to(['read'])]),
      comebackCount: a.integer().default(0).authorization((allow) => [allow.authenticated().to(['read'])]),
      totalVotes: a.integer().default(0).authorization((allow) => [allow.authenticated().to(['read'])]),
      majorityPicks: a.integer().default(0).authorization((allow) => [allow.authenticated().to(['read'])]),
    })
    .authorization((allow) => [allow.owner().to(['create', 'read', 'update', 'delete']), allow.authenticated().to(['read'])]),

  Installation: a
    .model({
      installId: a.string().required(),
      integrityStatus: a.string(),
      blocked: a.boolean().default(false),
    })
    .identifier(['installId'])
    .authorization((allow) => [allow.group('ADMINS')]),

  Poll: a
    .model({
      owner: a.string().authorization((allow) => [allow.owner().to(['read', 'delete'])]),
      authorAlias: a.string(),
      authorColor: a.string(),
      question: a.string().required(),
      category: a.ref('Category').required(),
      photoKey: a.string(),
      durationHours: a.integer().required(),
      allowComments: a.boolean().default(true),
      opensAt: a.datetime().required(),
      closesAt: a.datetime().required(),
      status: a.ref('PollStatus'),
      yesCount: a.integer().default(0),
      noCount: a.integer().default(0),
      finalResult: a.ref('Choice'),
    })
    .secondaryIndexes((index) => [index('status').sortKeys(['closesAt'])])
    .authorization((allow) => [allow.owner().to(['create', 'read', 'delete']), allow.authenticated().to(['read']), allow.group('ADMINS')]),

  // Votes are cast by a server function (milestone 3) that uses
  // id = `${pollId}#${userSub}`, so each person votes once per poll.
  Vote: a
    .model({
      pollId: a.id().required(),
      choice: a.ref('Choice').required(),
      countsForMajority: a.boolean().default(true),
    })
    .authorization((allow) => [allow.owner().to(['read'])]),

  Comment: a
    .model({
      owner: a.string().authorization((allow) => [allow.owner().to(['read', 'delete'])]),
      pollId: a.id().required(),
      authorAlias: a.string(),
      choice: a.ref('Choice').required(),
      text: a.string().required(),
      moderation: a.ref('ModerationStatus'),
    })
    .secondaryIndexes((index) => [index('pollId')])
    .authorization((allow) => [allow.owner().to(['create', 'read', 'delete']), allow.authenticated().to(['read']), allow.group('ADMINS')]),

  Report: a
    .model({
      targetType: a.ref('ReportTarget').required(),
      targetId: a.id().required(),
      reason: a.ref('ReportReason').required(),
      status: a.ref('ReportStatus'),
    })
    .authorization((allow) => [allow.owner().to(['create']), allow.group('ADMINS')]),

  Block: a
    .model({
      owner: a.string().authorization((allow) => [allow.owner().to(['read', 'delete'])]),
      blockedPollOrUserId: a.id().required(),
    })
    .authorization((allow) => [allow.owner()]),

  ScoreEvent: a
    .model({
      pollId: a.id().required(),
      type: a.ref('ScoreEventType').required(),
      pointsDelta: a.integer().required(),
      alertsDelta: a.integer().required(),
    })
    .authorization((allow) => [allow.owner().to(['read'])]),
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: { defaultAuthorizationMode: 'userPool' },
});
