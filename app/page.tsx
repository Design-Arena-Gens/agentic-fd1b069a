'use client';

import { useState } from 'react';
import { Sparkles, Video, Instagram, Youtube, TrendingUp, Zap, Target } from 'lucide-react';

type ContentType = 'instagram-reel' | 'youtube-short' | 'youtube-video' | 'caption';

interface GeneratedContent {
  type: ContentType;
  content: string;
}

export default function Home() {
  const [productName, setProductName] = useState('');
  const [productDescription, setProductDescription] = useState('');
  const [affiliateLink, setAffiliateLink] = useState('');
  const [contentType, setContentType] = useState<ContentType>('instagram-reel');
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!productName || !productDescription) {
      alert('Please fill in product name and description');
      return;
    }

    setIsGenerating(true);
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          productName,
          productDescription,
          affiliateLink,
          contentType,
        }),
      });

      const data = await response.json();
      setGeneratedContent({
        type: contentType,
        content: data.content,
      });
    } catch (error) {
      console.error('Error generating content:', error);
      alert('Failed to generate content. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = () => {
    if (generatedContent) {
      navigator.clipboard.writeText(generatedContent.content);
      alert('Content copied to clipboard!');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Sparkles className="w-12 h-12 text-yellow-400 mr-3" />
            <h1 className="text-5xl font-bold text-white">AI Affiliate Marketing Hub</h1>
          </div>
          <p className="text-xl text-gray-300">Generate viral content for Instagram & YouTube to boost your affiliate earnings</p>
        </header>

        {/* Features Section */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white/10 backdrop-blur-lg rounded-lg p-6 text-white">
            <Target className="w-10 h-10 text-green-400 mb-3" />
            <h3 className="text-xl font-semibold mb-2">Targeted Content</h3>
            <p className="text-gray-300">AI-powered scripts optimized for conversions</p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-lg p-6 text-white">
            <TrendingUp className="w-10 h-10 text-blue-400 mb-3" />
            <h3 className="text-xl font-semibold mb-2">Viral Potential</h3>
            <p className="text-gray-300">Engaging hooks and storytelling techniques</p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-lg p-6 text-white">
            <Zap className="w-10 h-10 text-yellow-400 mb-3" />
            <h3 className="text-xl font-semibold mb-2">Instant Generation</h3>
            <p className="text-gray-300">Create content in seconds, not hours</p>
          </div>
        </div>

        {/* Main Content Generator */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Product Details</h2>

            <div className="space-y-6">
              <div>
                <label className="block text-white font-medium mb-2">Product Name</label>
                <input
                  type="text"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-400 border border-white/30 focus:border-purple-400 focus:outline-none"
                  placeholder="e.g., Premium Wireless Headphones"
                />
              </div>

              <div>
                <label className="block text-white font-medium mb-2">Product Description</label>
                <textarea
                  value={productDescription}
                  onChange={(e) => setProductDescription(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-400 border border-white/30 focus:border-purple-400 focus:outline-none h-32"
                  placeholder="Describe the key features, benefits, and why people should buy it..."
                />
              </div>

              <div>
                <label className="block text-white font-medium mb-2">Affiliate Link (Optional)</label>
                <input
                  type="text"
                  value={affiliateLink}
                  onChange={(e) => setAffiliateLink(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-400 border border-white/30 focus:border-purple-400 focus:outline-none"
                  placeholder="https://your-affiliate-link.com"
                />
              </div>

              <div>
                <label className="block text-white font-medium mb-2">Content Type</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setContentType('instagram-reel')}
                    className={`flex items-center justify-center px-4 py-3 rounded-lg font-medium transition ${
                      contentType === 'instagram-reel'
                        ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                        : 'bg-white/20 text-white hover:bg-white/30'
                    }`}
                  >
                    <Instagram className="w-5 h-5 mr-2" />
                    IG Reel
                  </button>
                  <button
                    onClick={() => setContentType('youtube-short')}
                    className={`flex items-center justify-center px-4 py-3 rounded-lg font-medium transition ${
                      contentType === 'youtube-short'
                        ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white'
                        : 'bg-white/20 text-white hover:bg-white/30'
                    }`}
                  >
                    <Youtube className="w-5 h-5 mr-2" />
                    YT Short
                  </button>
                  <button
                    onClick={() => setContentType('youtube-video')}
                    className={`flex items-center justify-center px-4 py-3 rounded-lg font-medium transition ${
                      contentType === 'youtube-video'
                        ? 'bg-gradient-to-r from-red-600 to-red-400 text-white'
                        : 'bg-white/20 text-white hover:bg-white/30'
                    }`}
                  >
                    <Video className="w-5 h-5 mr-2" />
                    YT Video
                  </button>
                  <button
                    onClick={() => setContentType('caption')}
                    className={`flex items-center justify-center px-4 py-3 rounded-lg font-medium transition ${
                      contentType === 'caption'
                        ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white'
                        : 'bg-white/20 text-white hover:bg-white/30'
                    }`}
                  >
                    Caption
                  </button>
                </div>
              </div>

              <button
                onClick={handleGenerate}
                disabled={isGenerating}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold py-4 rounded-lg hover:from-green-600 hover:to-emerald-600 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {isGenerating ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2" />
                    Generate Content
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Output Section */}
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Generated Content</h2>

            {generatedContent ? (
              <div className="space-y-4">
                <div className="bg-black/30 rounded-lg p-6 text-white whitespace-pre-wrap max-h-[500px] overflow-y-auto">
                  {generatedContent.content}
                </div>
                <button
                  onClick={copyToClipboard}
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold py-3 rounded-lg hover:from-blue-600 hover:to-purple-600 transition"
                >
                  Copy to Clipboard
                </button>
                <div className="bg-yellow-500/20 border border-yellow-500/50 rounded-lg p-4 text-yellow-100">
                  <p className="font-semibold mb-2">💡 Pro Tips:</p>
                  <ul className="text-sm space-y-1 list-disc list-inside">
                    <li>Film in good lighting for better engagement</li>
                    <li>Add trending music to your reels/shorts</li>
                    <li>Include your affiliate link in bio/description</li>
                    <li>Post consistently for better reach</li>
                    <li>Engage with comments to boost algorithm</li>
                  </ul>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-gray-400 text-center">
                <Video className="w-16 h-16 mb-4 opacity-50" />
                <p className="text-lg">Your generated content will appear here</p>
                <p className="text-sm mt-2">Fill in the details and click Generate Content</p>
              </div>
            )}
          </div>
        </div>

        {/* Tips Section */}
        <div className="mt-12 bg-white/10 backdrop-blur-lg rounded-xl p-8 text-white">
          <h2 className="text-2xl font-bold mb-4">🚀 Maximize Your Affiliate Earnings</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-semibold mb-2 text-purple-300">Instagram Strategy</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• Post Reels 3-5 times per week</li>
                <li>• Use trending audio and hashtags</li>
                <li>• Link in bio with link tree</li>
                <li>• Story highlights for products</li>
                <li>• Engage in first hour after posting</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2 text-red-300">YouTube Strategy</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• Upload Shorts daily for maximum reach</li>
                <li>• Create detailed product reviews</li>
                <li>• Pin affiliate link in comments</li>
                <li>• Use compelling thumbnails</li>
                <li>• SEO-optimized titles and descriptions</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
