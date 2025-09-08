import { NextResponse } from 'next/server';
import { projectOperations } from '@/lib/firestore-operations';

// Function to generate random project data
function generateProjectTitle(): string {
  const adjectives = ['Smart', 'Modern', 'Advanced', 'Innovative', 'Dynamic', 'Interactive', 'Responsive', 'Efficient', 'Elegant', 'Powerful'];
  const nouns = ['Dashboard', 'Platform', 'App', 'System', 'Tool', 'Manager', 'Tracker', 'Builder', 'Hub', 'Portal'];
  const types = ['Web', 'Mobile', 'Desktop', 'AI', 'Cloud', 'Social', 'E-commerce', 'Analytics', 'Chat', 'Finance'];
  
  return `${adjectives[Math.floor(Math.random() * adjectives.length)]} ${types[Math.floor(Math.random() * types.length)]} ${nouns[Math.floor(Math.random() * nouns.length)]}`;
}

function generateProjectDescription(): string {
  const descriptions = [
    'A cutting-edge application built with modern technologies and best practices',
    'Full-stack solution with real-time features and responsive design',
    'Innovative platform that solves real-world problems with elegant solutions',
    'Comprehensive system with advanced features and intuitive user interface',
    'Modern web application with seamless user experience and powerful functionality',
    'Interactive platform designed for scalability and performance optimization',
    'Feature-rich application with clean architecture and modern UI/UX',
    'Robust solution built with industry-standard technologies and frameworks',
    'Dynamic platform with real-time updates and collaborative features',
    'Professional-grade application with enterprise-level security and performance'
  ];
  
  return descriptions[Math.floor(Math.random() * descriptions.length)];
}

function generateTechStack(): string[] {
  const allTech = [
    'React', 'Vue.js', 'Angular', 'Next.js', 'Nuxt.js', 'Svelte',
    'Node.js', 'Express', 'FastAPI', 'Django', 'Flask', 'Spring Boot',
    'TypeScript', 'JavaScript', 'Python', 'Java', 'Go', 'Rust',
    'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Firebase', 'Supabase',
    'AWS', 'Vercel', 'Netlify', 'Docker', 'Kubernetes', 'GraphQL',
    'Tailwind CSS', 'Styled Components', 'Material-UI', 'Chakra UI',
    'Socket.io', 'WebRTC', 'Stripe', 'Auth0', 'Jest', 'Cypress'
  ];
  
  const stackSize = Math.floor(Math.random() * 4) + 3; // 3-6 technologies
  const shuffled = allTech.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, stackSize);
}

function generateProjectImage(): string {
  const imageIds = [
    'photo-1460925895917-afdab827c52f', // Analytics dashboard
    'photo-1551288049-bebda4e38f71', // Data visualization
    'photo-1555949963-aa79dcee981c', // Mobile app
    'photo-1498050108023-c5249f4df085', // Coding
    'photo-1557804506-669a67965ba0', // Workspace
    'photo-1526374965328-7f61d4dc18c5', // Technology
    'photo-1563206767-5b18f218e8de', // Web development
    'photo-1454165804606-c3d57bc86b40', // Business
    'photo-1593508512255-86ab42a8e620', // Programming
    'photo-1517180102446-f3ece451e9d8' // Design
  ];
  
  const randomId = imageIds[Math.floor(Math.random() * imageIds.length)];
  return `https://images.unsplash.com/${randomId}?w=800&h=600&fit=crop`;
}

export async function POST(request: Request) {
  try {
    console.log('🎲 API: Generate projects endpoint called');
    const { count = 5 } = await request.json(); // Reduce default to 5
    console.log('🎲 API: Generating', count, 'projects');
    
    // Generate random projects using the actual project operations
    const createdProjects = [];
    for (let i = 0; i < count; i++) {
      const projectData = {
        userId: 'cc7Q6JtqeDVLyIwYpM9GeLp5mFz2', // Default user ID
        title: generateProjectTitle(),
        description: generateProjectDescription(),
        techStack: generateTechStack(),
        imageUrl: generateProjectImage(),
        githubUrl: `https://github.com/example/project-${Date.now()}-${i}`,
        demoUrl: `https://project-${Date.now()}-${i}.vercel.app`,
      };
      
      const projectId = await projectOperations.createProject(projectData);
      createdProjects.push(projectId);
      
      // Small delay to avoid overwhelming Firebase
      if (i < count - 1) {
        await new Promise(resolve => setTimeout(resolve, 100));
      }
    }
    
    console.log('✅ API: Successfully generated', createdProjects.length, 'projects');
    return NextResponse.json({ 
      success: true, 
      message: `Successfully added ${count} random projects to the feed!`,
      projectIds: createdProjects
    });
  } catch (error) {
    console.error('❌ API: Error generating projects:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to generate projects' },
      { status: 500 }
    );
  }
}
