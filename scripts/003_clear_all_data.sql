-- Limpar todos os dados das tabelas
DELETE FROM hype_metrics;
DELETE FROM trending_videos;
DELETE FROM youtube_videos;
DELETE FROM youtube_channels;

-- Resetar sequências se houver
-- (não há sequências neste caso, mas é boa prática)

-- Confirmar limpeza
SELECT 'Dados limpos com sucesso!' as message;
