'use client';

import CursorTracker from "@/components/CursorTracker";
import ClientOnlyNavigation from "@/components/ClientOnlyNavigation";
import CreateProjectForm from "@/components/CreateProjectForm";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function NewProjectPage() {

  return (
    <ProtectedRoute>
      <div className="min-h-screen gradient-bg relative overflow-hidden">
        <CursorTracker />
        <ClientOnlyNavigation />
        
        {/* Enhanced Background decorative elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-32 left-16 w-22 h-22 float-element rounded-full animate-float animate-pulse-slow"></div>
          <div className="absolute bottom-24 right-16 w-26 h-26 float-element rounded-full animate-float-delay animate-glow"></div>
          <div className="absolute top-2/3 left-1/3 w-20 h-20 float-element rounded-full animate-float animate-breathe"></div>
        </div>

        <div className="relative z-10 page-content page-transition">
          <div className="container mx-auto px-6">
            <div className="text-center mb-8">
              <h1 className="text-3xl lg:text-5xl font-black text-white mb-6 text-shadow-lg animate-fade-in-up">
                Share Your Project
              </h1>
              <p className="text-lg lg:text-xl text-white/80 mb-8 max-w-2xl mx-auto animate-fade-in-up animate-delay-200">
                Upload your amazing project and showcase it to the DevFolio community!
              </p>
            </div>

            <CreateProjectForm />
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
