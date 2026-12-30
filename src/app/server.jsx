import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';

export default async function SessionServer() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  console.log('session data from server', session);
  console.log(session?.user);

  if (!session?.user) {
    redirect('/auth/signin');
  }

  return (
    <div>
      <h1>Calling From Session Server, {session?.user?.name}</h1>
    </div>
  );
}
