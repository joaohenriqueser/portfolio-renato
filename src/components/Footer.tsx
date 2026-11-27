import React from 'react';
import { authorProfile } from '../data/projectsData';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-zinc-200/80 py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
        <p className="font-medium text-zinc-800">{authorProfile.fullName}</p>
        <p>{authorProfile.course}</p>
      </div>
    </footer>
  );
};
