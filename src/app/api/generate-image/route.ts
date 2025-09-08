import { NextResponse } from 'next/server';

// This API route generates AI images for projects
export async function POST(request: Request) {
  try {
    const { prompt: _prompt, techStack, projectTitle, style: _style } = await request.json();

    // For now, we'll use Unsplash as a reliable source of high-quality images
    // In the future, this can be enhanced with actual AI generation services like:
    // - OpenAI DALL-E
    // - Stability AI
    // - Replicate
    // - Hugging Face Inference API

    let searchQuery = '';
    
    // Build search query based on available information
    if (techStack && techStack.trim()) {
      // Extract major technologies for better search results
      const techs = techStack.toLowerCase().split(',').map((t: string) => t.trim());
      const majorTechs = techs.filter((tech: string) => 
        ['react', 'vue', 'angular', 'node', 'python', 'java', 'javascript', 'typescript', 'swift', 'kotlin', 'flutter', 'django', 'express', 'nextjs', 'nuxt'].includes(tech)
      );
      
      if (majorTechs.length > 0) {
        searchQuery = majorTechs[0]; // Use the first major tech
      } else {
        searchQuery = techs[0] || 'software'; // Fallback to first tech or generic
      }
    } else if (projectTitle && projectTitle.trim()) {
      // Extract keywords from project title
      const titleKeywords = projectTitle.toLowerCase().split(' ').filter((word: string) => 
        word.length > 3 && !['the', 'and', 'for', 'with', 'this', 'that', 'project', 'app', 'application'].includes(word)
      );
      searchQuery = titleKeywords[0] || 'technology';
    } else {
      searchQuery = 'software development';
    }

    // Add style-specific terms
    const styleTerms = {
      modern: ['minimal', 'clean', 'modern'],
      tech: ['technology', 'digital', 'futuristic'],
      abstract: ['abstract', 'geometric', 'pattern'],
      code: ['code', 'programming', 'development']
    };

    const styleKeywords = styleTerms[_style as keyof typeof styleTerms] || styleTerms.modern;
    const finalQuery = [searchQuery, ...styleKeywords, 'technology'].join(',');

    // Create different Unsplash URLs with various orientations and sizes
    const imageOptions = [
      `https://source.unsplash.com/800x600/?${encodeURIComponent(finalQuery)}`,
      `https://source.unsplash.com/900x600/?${encodeURIComponent(finalQuery + ',computer')}`,
      `https://source.unsplash.com/800x500/?${encodeURIComponent(finalQuery + ',software')}`,
      `https://source.unsplash.com/1000x600/?${encodeURIComponent(finalQuery + ',web')}`
    ];

    // Select a random option to provide variety
    const selectedImage = imageOptions[Math.floor(Math.random() * imageOptions.length)];

    return NextResponse.json({
      success: true,
      imageUrl: selectedImage,
      prompt: finalQuery,
      message: 'AI-style image generated successfully!'
    });

  } catch (error) {
    console.error('Error generating AI image:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to generate AI image',
        message: 'Please try again or use the upload option.'
      },
      { status: 500 }
    );
  }
}
