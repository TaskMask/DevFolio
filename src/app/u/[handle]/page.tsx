import CursorTracker from "@/components/CursorTracker";
import ClientOnlyNavigation from "@/components/ClientOnlyNavigation";

interface UserProfilePageProps {
  params: Promise<{
    handle: string;
  }>;
}

export default async function UserProfilePage({ params }: UserProfilePageProps) {
  const { handle } = await params;
  return (
    <div className="min-h-screen gradient-bg relative overflow-hidden">
      <CursorTracker />
        <ClientOnlyNavigation />
      
      {/* Enhanced Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-28 left-8 w-26 h-26 float-element rounded-full animate-float animate-glow"></div>
        <div className="absolute bottom-28 right-8 w-22 h-22 float-element rounded-full animate-float-delay animate-breathe"></div>
        <div className="absolute top-1/3 left-1/2 w-18 h-18 float-element rounded-full animate-float animate-pulse-slow"></div>
      </div>

      <div className="relative z-10 page-content page-transition">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <h1 className="text-3xl lg:text-5xl font-black text-white mb-6 text-shadow-lg animate-fade-in-up">
              User Profile
            </h1>
            <p className="text-lg lg:text-xl text-white/80 mb-8 max-w-2xl mx-auto animate-fade-in-up animate-delay-200">
              Profile for: <span className="text-violet-300 font-bold">@{handle}</span>
            </p>
            
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div className="glass-dark p-8 rounded-3xl border-violet-500/20 animate-scale-in animate-delay-400 interactive-element">
                <h3 className="text-2xl font-bold text-white mb-4">👤 Profile Info</h3>
                <p className="text-white/70">
                  Coming soon: Avatar, bio, branch, year, and contact info
                </p>
              </div>
              <div className="glass-dark p-8 rounded-3xl border-violet-500/20 animate-scale-in animate-delay-500 interactive-element">
                <h3 className="text-2xl font-bold text-white mb-4">🚀 Projects</h3>
                <p className="text-white/70">
                  Coming soon: Grid of user&apos;s uploaded projects
                </p>
              </div>
              <div className="glass-dark p-8 rounded-3xl border-violet-500/20 animate-scale-in animate-delay-600 interactive-element">
                <h3 className="text-2xl font-bold text-white mb-4">📊 Stats</h3>
                <p className="text-white/70">
                  Coming soon: Project count, likes received, and activity
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
