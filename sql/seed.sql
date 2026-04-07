insert into public.themes (name, occasion, preview_image_url, config_json, is_featured)
values
  (
    'Aniversario elegante',
    'aniversario',
    'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1200&q=80',
    '{"palette":["#6f4a4d","#f8ebe4","#d9b08c"],"font":"Cormorant Garamond","layout":"editorial","blocks":["dedicatoria","timeline","motivos"]}'::jsonb,
    true
  ),
  (
    'Cumpleaños romántico',
    'cumpleanos',
    'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1200&q=80',
    '{"palette":["#9b5e5c","#fff2eb","#e8c4a0"],"font":"Cormorant Garamond","layout":"celebration","blocks":["dedicatoria","galeria","carta"]}'::jsonb,
    true
  ),
  (
    'Cumplemes minimal',
    'cumplemes',
    'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80',
    '{"palette":["#5a4851","#faf5f2","#c7afab"],"font":"Manrope","layout":"minimal","blocks":["mensaje","galeria","reveal"]}'::jsonb,
    true
  ),
  (
    'San Valentín intenso',
    'san-valentin',
    'https://images.unsplash.com/photo-1516589091380-5d8e87df6999?auto=format&fit=crop&w=1200&q=80',
    '{"palette":["#6f3947","#f9ecea","#dcb099"],"font":"Cormorant Garamond","layout":"dramatic","blocks":["dedicatoria","motivos","countdown"]}'::jsonb,
    true
  ),
  (
    'Porque sí delicado',
    'porque-si',
    'https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=1200&q=80',
    '{"palette":["#7d5f5c","#fcf0eb","#ddbca8"],"font":"Manrope","layout":"soft","blocks":["mensaje","galeria","carta"]}'::jsonb,
    false
  ),
  (
    'Escapada inolvidable',
    'escapada',
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    '{"palette":["#5e4f56","#f7f0e9","#c8a888"],"font":"Cormorant Garamond","layout":"travel","blocks":["mapa","timeline","reveal"]}'::jsonb,
    true
  )
on conflict do nothing;
