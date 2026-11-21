INSERT INTO storage.buckets (id, name, public, file_size_limit)
VALUES ('blog-images', 'blog-images', false, 10485760)
ON CONFLICT (id) DO NOTHING;
