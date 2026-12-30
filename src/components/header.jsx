'use client';
import { signOut, useSession } from '@/lib/auth-client';
import { Link } from '@heroui/react';
import { useState } from 'react';
import { toast } from 'sonner';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { data: sessionData, isPending, error } = useSession();
  console.log(sessionData, isPending, error);
  console.log(sessionData?.session);
  console.log(sessionData?.user);

  const user = sessionData?.user;

  if (isPending) {
    return <div>Loading...</div>;
  }

  if (error) {
    return toast('user session error', error);
  }

  const links = (
    <>
      <li>
        <Link href="/">Home</Link>
      </li>
      <li>
        <Link href="/dashboard">Dashboard</Link>
      </li>
      <li>
        <Link href="/auth/signup">Signup</Link>
      </li>
      {user ? (
        <li>
          <button onClick={() => signOut()}>Signout</button>
        </li>
      ) : (
        <li>
          <Link href="/auth/signin">Signin</Link>
        </li>
      )}
    </>
  );

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-separator bg-background/70 backdrop-blur-lg">
      <header className="flex h-16 items-center justify-between px-6">
        <div className="flex items-center gap-4">
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className="sr-only">Menu</span>
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
          <div className="flex gap-3 text-xl">
            <h1>Better Auth</h1>
            <p>{user && user.name}</p>
          </div>
        </div>
        <ul className="hidden items-center gap-4 md:flex">{links}</ul>
      </header>
      {isMenuOpen && (
        <div className="border-t border-separator md:hidden">
          <ul className="flex flex-col gap-2 p-4">{links}</ul>
        </div>
      )}
    </nav>
  );
};
