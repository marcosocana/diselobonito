-- Seed initial templates and demo content for diselobonito

insert into themes (name, occasion, preview_image_url, config_json, is_featured) values
('Aniversario elegante', 'aniversario', 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1', '{"palette": ["#8d6260","#f7e7dd"], "font": "serif"}', true),
('Cumpleaños romántico', 'cumpleaños', 'https://images.unsplash.com/photo-1517841905240-472988babdf9', '{"palette": ["#b58f90","#fff1ed"], "font": "serif"}', true),
('Cumplemes minimal', 'cumplemes', 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee', '{"palette": ["#c2a8a7","#faf0ed"], "font": "sans"}', false),
('San Valentín intenso', 'san-valentin', 'https://images.unsplash.com/photo-1514996937319-344454492b37', '{"palette": ["#7b4050","#fde8e3"], "font": "serif"}', true),
('Porque sí delicado', 'porque-si', 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429', '{"palette": ["#d1b5aa","#fff6f1"], "font": "sans"}', false),
('Escapada inolvidable', 'escapada', 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee', '{"palette": ["#9b7f82","#f7efe9"], "font": "serif"}', true);

-- Demo user and experiences can be inserted from Supabase Auth and app logic after setup.
