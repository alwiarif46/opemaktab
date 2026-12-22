import { handleApplication } from '../../server/application-core.mjs';
import { openD1Store } from '../../server/d1-store.mjs';
import { parentRegistration } from '../../server/registration.mjs';

export const onRequest = ({ request, env }) => handleApplication(request, parentRegistration, {
  store: openD1Store(env.APPLICATIONS, env.REGISTRATION_STATUS, parentRegistration),
  siteOrigin: new URL(request.url).origin
});
