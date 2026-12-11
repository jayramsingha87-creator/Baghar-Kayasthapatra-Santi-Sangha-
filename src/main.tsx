import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  hasError: boolean;
}

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F9F6F1] text-[#151110] p-6 text-center">
          <div className="max-w-md space-y-4">
            <h1 className="font-display text-2xl font-bold text-[#9E191E]">
              বাঘাড় কায়স্থপাড়া শান্তি সংঘ
            </h1>
            <p className="text-sm text-[#5A4E49]">
              পেজটি লোড করতে সমস্যা হয়েছে। অনুগ্রহ করে রিলোড করুন।
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 rounded-md bg-[#9E191E] text-white text-sm font-semibold cursor-pointer"
            >
              পুনরায় লোড করুন / Reload
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <AppErrorBoundary>
    <App />
  </AppErrorBoundary>
);
