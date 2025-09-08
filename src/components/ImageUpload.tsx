'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { X } from 'lucide-react';
import { UploadDropzone } from '@/lib/uploadthing';
import { useAuth } from '@/contexts/AuthContext';

interface ImageUploadProps {
  onUploadComplete: (url: string) => void;
  currentImage?: string;
  className?: string;
}

export default function ImageUpload({ 
  onUploadComplete, 
  currentImage, 
  className = ""
}: ImageUploadProps) {
  const { user } = useAuth();

  const getAuthToken = async () => {
    if (!user) return null;
    return await user.getIdToken();
  };
  
  useEffect(() => {
    console.log('🖼️ ImageUpload: Component mounted');
    console.log('🖼️ ImageUpload: UploadDropzone imported:', typeof UploadDropzone);
  }, []);
  
  const clearImage = () => {
    onUploadComplete('');
  };

  if (currentImage) {
    return (
      <Card className={`p-6 ${className}`}>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Project Image</h3>
            <Button
              variant="outline"
              size="sm"
              onClick={clearImage}
              className="text-red-600 hover:text-red-700"
            >
              <X className="h-4 w-4 mr-1" />
              Remove
            </Button>
          </div>
          <div className="relative w-full h-64 rounded-lg overflow-hidden border">
            <Image
              src={currentImage}
              alt="Project preview"
              width={400}
              height={256}
              className="object-cover w-full h-full"
              unoptimized={true}
            />
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className={`p-6 ${className}`}>
      <div className="space-y-6">
        <div className="text-center">
          <h3 className="text-lg font-semibold mb-2">Add Project Image</h3>
          <p className="text-gray-600 text-sm">Upload an image for your project</p>
        </div>

        <div className="space-y-4">
          {/* Debug info */}
          <div className="text-sm text-gray-500 mb-4">
            <p>UploadDropzone Status: Loading...</p>
          </div>
          
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 hover:border-gray-400 transition-colors">
            <UploadDropzone
              endpoint="projectImageUploader"
              appearance={{
                button: "ut-button:bg-blue-600 ut-button:hover:bg-blue-700",
                container: "border-2 border-dashed border-gray-300 rounded-lg p-8 hover:border-gray-400 transition-colors",
                label: "text-gray-600",
              }}
              onClientUploadComplete={(res) => {
                console.log('🖼️ ImageUpload: Upload completed, full response:', JSON.stringify(res, null, 2));
                if (res && res.length > 0 && res[0].url) {
                  console.log('🖼️ ImageUpload: Using res[0].url:', res[0].url);
                  onUploadComplete(res[0].url);
                }
              }}
              onUploadError={(error: Error) => {
                console.error('🖼️ ImageUpload: Upload error:', error);
                alert(`Upload failed: ${error.message}`);
              }}
              onUploadBegin={(name: string) => {
                console.log('🖼️ ImageUpload: Upload started for file:', name);
              }}
              onDrop={(acceptedFiles) => {
                console.log('🖼️ ImageUpload: Files dropped:', acceptedFiles);
              }}
            />
          </div>
          
          {/* Fallback native file input for testing */}
          <div className="mt-4 p-4 bg-gray-100 rounded">
            <p className="text-sm text-gray-600 mb-2">Fallback file input (for testing):</p>
            <input 
              type="file" 
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  console.log('🖼️ Native input: File selected:', file.name, file.type, file.size);
                  // For now, just log that a file was selected
                  alert(`File selected: ${file.name} (${file.type})`);
                }
              }}
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
          </div>
        </div>
      </div>
    </Card>
  );
}
