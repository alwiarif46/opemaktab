import { handleApplication } from '../../server/application-core.mjs';
import { openD1Store } from '../../server/d1-store.mjs';
import { teacherApplications } from '../../server/teacher-applications.mjs';

export const onRequest = ({ request, env }) => handleApplication(request, teacherApplications, {
  store: openD1Store(env.APPLICATIONS, env.TEACHER_APPLICATION_STATUS, teacherApplications),
  siteOrigin: new URL(request.url).origin
});
