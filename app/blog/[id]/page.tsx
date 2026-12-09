'use client';

import { useParams, useRouter } from 'next/navigation';
import { blogPosts } from '@/lib/data';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function BlogPost() {
  const params = useParams();
  const router = useRouter();
  const [post, setPost] = useState<any>(null);

  useEffect(() => {
    if (params.id) {
      const foundPost = blogPosts.find(p => p.id === parseInt(params.id as string));
      setPost(foundPost);
    }
  }, [params.id]);

  if (!post) {
    return (
      <div style={{
        minHeight: '60vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        gap: '2rem',
        padding: '4rem 1rem'
      }}>
        <h2 style={{ fontSize: '2rem', color: '#1f2937' }}>Article not found</h2>
        <button
          onClick={() => router.push('/#blog')}
          style={{
            padding: '0.75rem 2rem',
            backgroundColor: '#047857',
            color: 'white',
            border: 'none',
            borderRadius: '0.5rem',
            cursor: 'pointer',
            fontWeight: 600,
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#065f46'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#047857'}
        >
          ← Back to Blog
        </button>
      </div>
    );
  }

  // Function to render HTML content safely
  const renderContent = () => {
    if (post.fullContent) {
      return <div dangerouslySetInnerHTML={{ __html: post.fullContent }} />;
    }
    return <div dangerouslySetInnerHTML={{ __html: post.content }} />;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      style={{
        maxWidth: '800px',
        margin: '0 auto',
        padding: '4rem 1rem',
        minHeight: '70vh'
      }}
    >
      <button
        onClick={() => router.push('/#blog')}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          color: '#047857',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          fontSize: '1rem',
          fontWeight: 500,
          marginBottom: '2rem',
          transition: 'all 0.3s ease'
        }}
        onMouseEnter={(e) => e.currentTarget.style.color = '#065f46'}
        onMouseLeave={(e) => e.currentTarget.style.color = '#047857'}
      >
        <i className="fas fa-arrow-left"></i> Back to Blog
      </button>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <span style={{
          display: 'inline-block',
          fontSize: '0.75rem',
          fontWeight: 600,
          color: '#059669',
          textTransform: 'uppercase',
          backgroundColor: '#ecfdf5',
          padding: '0.25rem 0.75rem',
          borderRadius: '9999px',
          marginBottom: '1rem'
        }}>
          {post.category}
        </span>
        
        <h1 style={{
          fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
          fontWeight: 700,
          color: '#1f2937',
          marginBottom: '1rem',
          lineHeight: 1.2
        }}>{post.title}</h1>
        
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '1.5rem',
          marginBottom: '2rem',
          color: '#6b7280',
          fontSize: '0.875rem'
        }}>
          <span><i className="far fa-user" style={{ marginRight: '0.5rem' }}></i>{post.author}</span>
          <span><i className="far fa-calendar" style={{ marginRight: '0.5rem' }}></i>{post.date}</span>
          <span><i className="far fa-clock" style={{ marginRight: '0.5rem' }}></i>{post.readTime}</span>
        </div>

        {/* Content with HTML rendering */}
        <div style={{
          borderTop: '2px solid #f3f4f6',
          paddingTop: '2rem',
          color: '#4b5563',
          lineHeight: 1.9,
          fontSize: '1.05rem'
        }}>
          {renderContent()}
        </div>

        <div style={{
          marginTop: '3rem',
          paddingTop: '2rem',
          borderTop: '1px solid #e5e7eb'
        }}>
          <button
            onClick={() => router.push('/#blog')}
            style={{
              padding: '0.75rem 2rem',
              backgroundColor: '#047857',
              color: 'white',
              border: 'none',
              borderRadius: '0.5rem',
              cursor: 'pointer',
              fontWeight: 600,
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#065f46'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#047857'}
          >
            ← Back to All Articles
          </button>
        </div>
      </motion.div>

      {/* Add styles for blog content */}
      <style>{`
        .blog-content h3 {
          font-size: 1.3rem;
          font-weight: 700;
          color: #1f2937;
          margin-top: 2rem;
          margin-bottom: 1rem;
        }
        .blog-content h2 {
          font-size: 1.5rem;
          font-weight: 700;
          color: #1f2937;
          margin-top: 2.5rem;
          margin-bottom: 1rem;
        }
        .blog-content p {
          margin-bottom: 1.2rem;
          line-height: 1.9;
        }
        .blog-content strong {
          font-weight: 700;
          color: #1f2937;
        }
        .blog-content br {
          display: block;
          content: "";
          margin-top: 0.5rem;
        }
        .blog-content ul, .blog-content ol {
          margin: 1rem 0 1.5rem 1.5rem;
        }
        .blog-content li {
          margin-bottom: 0.5rem;
        }
        .blog-content blockquote {
          border-left: 4px solid #059669;
          padding-left: 1.5rem;
          margin: 1.5rem 0;
          font-style: italic;
          color: #4b5563;
        }
        .blog-content .highlight-box {
          background-color: #f9fafb;
          padding: 1.5rem;
          border-radius: 0.5rem;
          border-left: 4px solid #059669;
          margin: 1.5rem 0;
        }
      `}</style>
    </motion.div>
  );
}