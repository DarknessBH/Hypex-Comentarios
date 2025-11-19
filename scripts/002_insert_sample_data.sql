-- Dados de exemplo para demonstração

-- Inserir canais de exemplo
INSERT INTO public.youtube_channels (id, channel_name, subscriber_count, video_count, view_count, description, thumbnail_url)
VALUES 
  ('UC_x5XG1OV2P6uZZ5FSM9Ttw', 'Google Developers', 2500000, 1500, 150000000, 'Canal oficial do Google Developers', 'https://yt3.googleusercontent.com/ytc/default'),
  ('UCX6OQ3DkcsbYNE6H8uQQuVA', 'MrBeast', 180000000, 800, 30000000000, 'Canal de entretenimento e desafios', 'https://yt3.googleusercontent.com/ytc/default'),
  ('UCsooa4yRKGN_zEE8iknghZA', 'TED-Ed', 18000000, 2000, 3000000000, 'Lições educacionais animadas', 'https://yt3.googleusercontent.com/ytc/default')
ON CONFLICT (id) DO NOTHING;

-- Inserir vídeos de exemplo
INSERT INTO public.youtube_videos (id, channel_id, title, description, published_at, view_count, like_count, comment_count, duration, thumbnail_url, tags, category_id)
VALUES 
  ('dQw4w9WgXcQ', 'UC_x5XG1OV2P6uZZ5FSM9Ttw', 'Novidades do Google I/O 2024', 'Principais anúncios do evento', NOW() - INTERVAL '2 days', 1500000, 85000, 3200, 720, 'https://i.ytimg.com/vi/default/maxresdefault.jpg', ARRAY['google', 'io', 'tech'], '28'),
  ('jNQXAC9IVRw', 'UCX6OQ3DkcsbYNE6H8uQQuVA', 'Desafio dos $1,000,000', 'Maior desafio já feito', NOW() - INTERVAL '1 day', 45000000, 3500000, 125000, 1200, 'https://i.ytimg.com/vi/default/maxresdefault.jpg', ARRAY['challenge', 'money', 'viral'], '24'),
  ('y8Kyi0WNg40', 'UCsooa4yRKGN_zEE8iknghZA', 'Como funciona a IA?', 'Explicação animada sobre inteligência artificial', NOW() - INTERVAL '3 days', 2800000, 125000, 8500, 480, 'https://i.ytimg.com/vi/default/maxresdefault.jpg', ARRAY['ai', 'education', 'animation'], '27'),
  ('9bZkp7q19f0', 'UC_x5XG1OV2P6uZZ5FSM9Ttw', 'Tutorial de Machine Learning', 'Aprenda ML do zero', NOW() - INTERVAL '5 days', 890000, 42000, 1800, 900, 'https://i.ytimg.com/vi/default/maxresdefault.jpg', ARRAY['ml', 'tutorial', 'coding'], '28'),
  ('kJQP7kiw5Fk', 'UCX6OQ3DkcsbYNE6H8uQQuVA', 'Construindo a maior casa do mundo', 'Projeto épico de construção', NOW() - INTERVAL '4 days', 38000000, 2800000, 95000, 1500, 'https://i.ytimg.com/vi/default/maxresdefault.jpg', ARRAY['building', 'epic', 'viral'], '24')
ON CONFLICT (id) DO NOTHING;

-- Inserir métricas de hype
INSERT INTO public.hype_metrics (video_id, hype_score, engagement_rate, growth_rate, trending_score, relevance_score, calculated_at)
VALUES 
  ('dQw4w9WgXcQ', 78.5, 5.87, 12.3, 82.0, 75.5, NOW()),
  ('jNQXAC9IVRw', 95.8, 8.11, 45.2, 98.5, 92.3, NOW()),
  ('y8Kyi0WNg40', 72.3, 4.75, 8.5, 70.8, 85.2, NOW()),
  ('9bZkp7q19f0', 65.2, 4.94, 5.2, 62.5, 78.9, NOW()),
  ('kJQP7kiw5Fk', 92.1, 7.63, 38.7, 94.2, 88.7, NOW())
ON CONFLICT (video_id, calculated_at) DO NOTHING;
