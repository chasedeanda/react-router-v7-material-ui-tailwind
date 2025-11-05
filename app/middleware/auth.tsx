// import { redirect } from 'react-router';
// import { userContext } from '~/context';
// import { getSession } from '~/sessions.server';

export const requireAuth = async () => {
  // const session = await getSession(request);
  // const userId = session.get('userId');

  // if (!userId) {
  //   throw redirect('/login');
  // }

  console.log('Authenticated user');

  // const user = await getUserById(userId);
  // context.set(userContext, user);
};
