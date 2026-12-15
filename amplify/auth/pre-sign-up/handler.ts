import type { PreSignUpTriggerHandler } from 'aws-lambda';

const ANON_DOMAIN = '@anon.dizdat.app';

/** Confirms anonymous accounts silently and rejects any other sign-up. */
export const handler: PreSignUpTriggerHandler = async (event) => {
  const email = event.request.userAttributes.email ?? '';
  if (!email.endsWith(ANON_DOMAIN) || !/^[a-f0-9]{32}@/.test(email)) {
    throw new Error('Sign-up not allowed');
  }
  event.response.autoConfirmUser = true;
  event.response.autoVerifyEmail = false;
  return event;
};
