import { defineAuth } from '@aws-amplify/backend';

import { preSignUp } from './pre-sign-up/resource';

/**
 * Anonymous accounts. The app derives a sign-in from the recovery code:
 *   <hash>@anon.dizdat.app + derived password.
 * That address is not real and never receives mail; it only satisfies Cognito.
 * The pre-sign-up trigger confirms the account without any message.
 */
export const auth = defineAuth({
  loginWith: { email: true },
  groups: ['ADMINS'],
  triggers: { preSignUp },
});
