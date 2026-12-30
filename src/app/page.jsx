'use client';
import { useSession } from '@/lib/auth-client';

export default function Home() {
  const { data: sessionData } = useSession();

  const userName = sessionData?.user?.name;

  return (
    <div className="text-3xl font-semibold text-center my-12 space-y-12">
      <h1>Introduction to Better auth with next js</h1>
      <h2>Welcome to homepage {`${userName ? userName : ''}`}</h2>
    </div>
  );
}
