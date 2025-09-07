-- Seed ingredients database
INSERT INTO ingredients (name, category, calories_per_100g, protein_per_100g, carbs_per_100g, fat_per_100g, fiber_per_100g, common_serving_size, common_serving_name, allergens) VALUES
-- Proteins
('Pechuga de pollo', 'protein', 165, 31, 0, 3.6, 0, 150, 'porción', '{}'),
('Salmón', 'protein', 208, 25, 0, 12, 0, 120, 'filete', '{"pescado"}'),
('Huevos', 'protein', 155, 13, 1.1, 11, 0, 50, 'unidad', '{"huevo"}'),
('Atún en agua', 'protein', 116, 25, 0, 1, 0, 80, 'lata', '{"pescado"}'),
('Tofu', 'protein', 76, 8, 1.9, 4.8, 0.3, 100, 'porción', '{"soja"}'),

-- Carbohydrates
('Arroz integral', 'carbs', 111, 2.6, 23, 0.9, 1.8, 80, 'taza cocida', '{}'),
('Avena', 'carbs', 389, 16.9, 66.3, 6.9, 10.6, 40, 'taza seca', '{"gluten"}'),
('Quinoa', 'carbs', 120, 4.4, 22, 1.9, 2.8, 80, 'taza cocida', '{}'),
('Batata', 'carbs', 86, 1.6, 20, 0.1, 3, 150, 'unidad mediana', '{}'),
('Pan integral', 'carbs', 247, 13, 41, 4.2, 7, 30, 'rebanada', '{"gluten"}'),

-- Vegetables
('Brócoli', 'vegetables', 34, 2.8, 7, 0.4, 2.6, 100, 'taza', '{}'),
('Espinaca', 'vegetables', 23, 2.9, 3.6, 0.4, 2.2, 30, 'taza', '{}'),
('Tomate', 'vegetables', 18, 0.9, 3.9, 0.2, 1.2, 150, 'unidad mediana', '{}'),
('Zanahoria', 'vegetables', 41, 0.9, 10, 0.2, 2.8, 80, 'unidad mediana', '{}'),
('Pimiento rojo', 'vegetables', 31, 1, 7, 0.3, 2.5, 120, 'unidad', '{}'),

-- Fruits
('Manzana', 'fruits', 52, 0.3, 14, 0.2, 2.4, 150, 'unidad mediana', '{}'),
('Plátano', 'fruits', 89, 1.1, 23, 0.3, 2.6, 120, 'unidad mediana', '{}'),
('Fresas', 'fruits', 32, 0.7, 8, 0.3, 2, 100, 'taza', '{}'),
('Arándanos', 'fruits', 57, 0.7, 14, 0.3, 2.4, 100, 'taza', '{}'),

-- Fats
('Aguacate', 'fats', 160, 2, 9, 15, 7, 100, 'medio aguacate', '{}'),
('Aceite de oliva', 'fats', 884, 0, 0, 100, 0, 15, 'cucharada', '{}'),
('Almendras', 'fats', 579, 21, 22, 50, 12, 30, 'puñado', '{"frutos secos"}'),
('Nueces', 'fats', 654, 15, 14, 65, 7, 30, 'puñado', '{"frutos secos"}'),

-- Dairy
('Yogur griego natural', 'dairy', 59, 10, 3.6, 0.4, 0, 150, 'taza', '{"lácteos"}'),
('Queso cottage', 'dairy', 98, 11, 3.4, 4.3, 0, 100, 'taza', '{"lácteos"}'),
('Leche descremada', 'dairy', 42, 3.4, 5, 0.2, 0, 250, 'vaso', '{"lácteos"}');

-- Seed sample recipes
INSERT INTO recipes (name, description, meal_type, difficulty_level, prep_time_minutes, cook_time_minutes, servings, instructions, tips, total_calories, total_protein, total_carbs, total_fat, total_fiber, is_premium) VALUES
('Bowl de Quinoa con Pollo', 'Bowl nutritivo con quinoa, pollo a la plancha y vegetales frescos', 'lunch', 2, 15, 20, 1, 
'[
  {"step": 1, "instruction": "Cocinar 80g de quinoa según las instrucciones del paquete"},
  {"step": 2, "instruction": "Sazonar 150g de pechuga de pollo con sal, pimienta y hierbas"},
  {"step": 3, "instruction": "Cocinar el pollo a la plancha por 6-8 minutos por lado"},
  {"step": 4, "instruction": "Cortar 100g de brócoli y cocinar al vapor por 5 minutos"},
  {"step": 5, "instruction": "Servir la quinoa como base, agregar el pollo cortado y el brócoli"},
  {"step": 6, "instruction": "Aliñar con 1 cucharada de aceite de oliva y limón"}
]', 
'Puedes preparar la quinoa con anticipación. El pollo se puede marinar la noche anterior para más sabor.', 
520, 42, 35, 18, 6, true),

('Smoothie Verde Energético', 'Batido verde rico en nutrientes para empezar el día', 'breakfast', 1, 5, 0, 1,
'[
  {"step": 1, "instruction": "Agregar 30g de espinaca fresca al vaso de la licuadora"},
  {"step": 2, "instruction": "Añadir 1 plátano mediano pelado"},
  {"step": 3, "instruction": "Incorporar 100g de manzana sin semillas"},
  {"step": 4, "instruction": "Agregar 150ml de leche descremada"},
  {"step": 5, "instruction": "Licuar por 60 segundos hasta obtener consistencia suave"},
  {"step": 6, "instruction": "Servir inmediatamente con hielo si se desea"}
]',
'Para un smoothie más cremoso, congela el plátano previamente. Puedes añadir proteína en polvo para más saciedad.',
180, 8, 35, 2, 6, false),

('Salmón con Batata Asada', 'Filete de salmón con batata asada y ensalada verde', 'dinner', 3, 10, 25, 1,
'[
  {"step": 1, "instruction": "Precalentar el horno a 200°C"},
  {"step": 2, "instruction": "Cortar 150g de batata en cubos y sazonar con sal y aceite"},
  {"step": 3, "instruction": "Hornear la batata por 20 minutos"},
  {"step": 4, "instruction": "Sazonar 120g de filete de salmón con sal, pimienta y limón"},
  {"step": 5, "instruction": "Cocinar el salmón a la plancha por 4-5 minutos por lado"},
  {"step": 6, "instruction": "Preparar ensalada con 50g de espinaca y tomate cherry"},
  {"step": 7, "instruction": "Servir todo junto con un toque de aceite de oliva"}
]',
'El salmón está listo cuando se desmenuce fácilmente. No lo cocines demasiado para mantener su jugosidad.',
485, 32, 28, 24, 8, true);

-- Link ingredients to recipes
INSERT INTO recipe_ingredients (recipe_id, ingredient_id, quantity, unit) VALUES
-- Bowl de Quinoa con Pollo
((SELECT id FROM recipes WHERE name = 'Bowl de Quinoa con Pollo'), (SELECT id FROM ingredients WHERE name = 'Quinoa'), 80, 'gramos'),
((SELECT id FROM recipes WHERE name = 'Bowl de Quinoa con Pollo'), (SELECT id FROM ingredients WHERE name = 'Pechuga de pollo'), 150, 'gramos'),
((SELECT id FROM recipes WHERE name = 'Bowl de Quinoa con Pollo'), (SELECT id FROM ingredients WHERE name = 'Brócoli'), 100, 'gramos'),
((SELECT id FROM recipes WHERE name = 'Bowl de Quinoa con Pollo'), (SELECT id FROM ingredients WHERE name = 'Aceite de oliva'), 15, 'ml'),

-- Smoothie Verde Energético
((SELECT id FROM recipes WHERE name = 'Smoothie Verde Energético'), (SELECT id FROM ingredients WHERE name = 'Espinaca'), 30, 'gramos'),
((SELECT id FROM recipes WHERE name = 'Smoothie Verde Energético'), (SELECT id FROM ingredients WHERE name = 'Plátano'), 120, 'gramos'),
((SELECT id FROM recipes WHERE name = 'Smoothie Verde Energético'), (SELECT id FROM ingredients WHERE name = 'Manzana'), 100, 'gramos'),
((SELECT id FROM recipes WHERE name = 'Smoothie Verde Energético'), (SELECT id FROM ingredients WHERE name = 'Leche descremada'), 150, 'ml'),

-- Salmón con Batata Asada
((SELECT id FROM recipes WHERE name = 'Salmón con Batata Asada'), (SELECT id FROM ingredients WHERE name = 'Salmón'), 120, 'gramos'),
((SELECT id FROM recipes WHERE name = 'Salmón con Batata Asada'), (SELECT id FROM ingredients WHERE name = 'Batata'), 150, 'gramos'),
((SELECT id FROM recipes WHERE name = 'Salmón con Batata Asada'), (SELECT id FROM ingredients WHERE name = 'Espinaca'), 50, 'gramos'),
((SELECT id FROM recipes WHERE name = 'Salmón con Batata Asada'), (SELECT id FROM ingredients WHERE name = 'Tomate'), 80, 'gramos'),
((SELECT id FROM recipes WHERE name = 'Salmón con Batata Asada'), (SELECT id FROM ingredients WHERE name = 'Aceite de oliva'), 10, 'ml');
