import SessionServer from '@/app/server';
import { Suspense } from 'react';

const DashboardPage = async () => {
  return (
    <div className="text-center space-y-6 my-12">
      <h1>This is Dashboard page</h1>
      <Suspense fallback={<h2>loading...</h2>}>
        <SessionServer></SessionServer>
      </Suspense>
    </div>
  );
};

export default DashboardPage;
