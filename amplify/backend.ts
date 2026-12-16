import { defineBackend } from '@aws-amplify/backend';

import { auth } from './auth/resource';
import { data } from './data/resource';

const backend = defineBackend({ auth, data });

// Anonymous accounts: no email is ever sent, so turn off verification
// messages and self-service recovery by email. Recovery is the 12-char code.
const { cfnUserPool } = backend.auth.resources.cfnResources;
cfnUserPool.autoVerifiedAttributes = [];
// Cognito requires this list to be a subset of autoVerifiedAttributes.
cfnUserPool.userAttributeUpdateSettings = { attributesRequireVerificationBeforeUpdate: [] };
cfnUserPool.accountRecoverySetting = {
  recoveryMechanisms: [{ name: 'admin_only', priority: 1 }],
};
