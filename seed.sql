-- This script seeds the database with a sample published article.

-- Now insert the main article entry
INSERT INTO articles (id, slug, status, live_revision_id, created_at, updated_at)
VALUES (
  'art_01hysd3m7f6q8z9x0c1b2a3e4d',
  'lorem-ipsum',
  'published',
  'rev_01hysd3m7f6q8z9x0c1b2a3e4d',
  CAST(strftime('%s', 'now') AS INTEGER) * 1000,
  CAST(strftime('%s', 'now') AS INTEGER) * 1000
);

-- Create the article revision first
INSERT INTO article_revisions (id, article_id, title, subtitle, content_html, name, created_at, updated_at)
VALUES (
  'rev_01hysd3m7f6q8z9x0c1b2a3e4d',
  'art_01hysd3m7f6q8z9x0c1b2a3e4d',
  'My First Published Post',
  'This is a subtitle that gives a little more context to the article.',
  '<p>This is the main content of your article, rendered from HTML stored in the database. You can include any valid HTML here, such as paragraphs, lists, and headings. This initial post will explore the capabilities of modern web development and the power of a well-structured content management system.</p><h3>The Power of a Headless CMS</h3><p>A headless CMS separates the content repository (''body'') from its presentation layer (''head''). This architecture offers tremendous flexibility, allowing you to deliver content to any platform—websites, mobile apps, IoT devices, and more—through APIs. This approach future-proofs your content and enables developers to use their favorite tools and frameworks.</p><h4>Key Advantages:</h4><ul><li><strong>Flexibility:</strong> Use any frontend framework like React, Vue, or Svelte.</li><li><strong>Scalability:</strong> Scale your content delivery without being tied to a monolithic system.</li><li><strong>Security:</strong> Reduced attack surface since the content management interface is decoupled from the public-facing application.</li><li><strong>Performance:</strong> Optimized for speed, as content is delivered via lean APIs.</li></ul><p>Let''s dive into some more technical aspects.</p><h3>Code Highlighting and Preformatted Text</h3><p>Sharing code is a common requirement for technical articles. Here''s an example of a JavaScript code block:</p><pre><code class="language-javascript">function greet(name) {
  console.log(`Hello, ${name}!`);
}

greet(''World'');</code></pre><p>And here is a blockquote to emphasize a key point:</p><blockquote><p>The separation of concerns is a fundamental principle in software engineering that, when applied to content management, unlocks unparalleled agility and innovation.</p></blockquote><h3>Exploring Further Topics</h3><p>This is just the beginning. Future posts could delve into topics such as:</p><ol><li><strong>Advanced SEO Techniques:</strong> How to optimize your headless setup for search engines.</li><li><strong>Integrating with Third-Party Services:</strong> Connecting your CMS to analytics, marketing automation, and e-commerce platforms.</li><li><strong>Content Modeling Best Practices:</strong> Structuring your content for maximum reusability and clarity.</li><li><strong>Building a Jamstack Website:</strong> A step-by-step guide to creating a fast and secure site using JavaScript, APIs, and Markup.</li></ol><p>We are excited to have you on this journey. Feel free to edit this seed file to experiment with different content and explore the full potential of this platform!</p>',
  'Initial Publication',
  CAST(strftime('%s', 'now') AS INTEGER) * 1000,
  CAST(strftime('%s', 'now') AS INTEGER) * 1000
);

