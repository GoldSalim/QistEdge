'use client';

import { blogPosts } from '@/lib/data';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

export default function Insights() {
  const router = useRouter();

  const handleReadMore = (postId: number) => {
    router.push(`/blog/${postId}`);
  };

  return (
    <section id="blog" style={{
      padding: '5rem 0',
      backgroundColor: '#ffffff'
    }}>
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '0 1rem'
      }}>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          style={{
            fontSize: '1.875rem',
            fontWeight: 700,
            textAlign: 'center',
            marginBottom: '1rem'
          }}
          className="md:text-4xl"
        >
          Insights & Blog
        </motion.h2>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: '5rem' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          style={{
            height: '0.25rem',
            backgroundColor: '#059669',
            margin: '0 auto 3rem auto'
          }}
        ></motion.div>
        
        {/* Changed to use the blog-grid class for strict responsiveness */}
        <div 
          className="blog-grid"
          style={{
            display: 'grid',
            gap: '2rem'
          }}
        >
          {blogPosts.map((post, idx) => (
            <motion.div 
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}
              onClick={() => handleReadMore(post.id)}
              style={{
                border: '1px solid #e5e7eb',
                borderRadius: '0.75rem',
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                backgroundColor: '#ffffff',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <span style={{
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  color: '#059669',
                  textTransform: 'uppercase',
                  backgroundColor: '#ecfdf5',
                  padding: '0.25rem 0.75rem',
                  borderRadius: '9999px',
                  display: 'inline-block',
                  width: 'fit-content'
                }}>
                  {post.category}
                </span>
                <h4 style={{
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  marginTop: '0.75rem',
                  marginBottom: '0.5rem',
                  color: '#1f2937'
                }}>{post.title}</h4>
                <p style={{
                  color: '#4b5563',
                  fontSize: '0.875rem',
                  marginBottom: '1rem',
                  flex: 1
                }}>{post.excerpt}</p>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginTop: '0.5rem',
                  borderTop: '1px solid #f3f4f6',
                  paddingTop: '1rem'
                }}>
                  <div style={{
                    fontSize: '0.875rem',
                    color: '#9ca3af'
                  }}>
                    <i className="far fa-calendar" style={{ marginRight: '0.25rem' }}></i> {post.date}
                  </div>
                  <div style={{
                    fontSize: '0.875rem',
                    color: '#047857',
                    fontWeight: 500
                  }}>
                    Read More <i className="fas fa-arrow-right" style={{ marginLeft: '0.25rem' }}></i>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Added CSS to force 1 column on mobile */}
      <style>{`
        /* Mobile First - 1 column */
        .blog-grid {
          grid-template-columns: 1fr;
        }
        
        /* Small Tablets - 2 columns */
        @media (min-width: 640px) {
          .blog-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        
        /* Desktop - 3 columns */
        @media (min-width: 1024px) {
          .blog-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
      `}</style>
    </section>
  );
}