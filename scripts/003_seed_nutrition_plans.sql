-- Insert sample nutrition plans
INSERT INTO nutrition_plans (id, user_id, name, description, duration_weeks, calories_per_day, protein_grams, carbs_grams, fat_grams, is_active, created_by) VALUES
('550e8400-e29b-41d4-a716-446655440001', NULL, 'Plan de Pérdida de Peso', 'Plan balanceado para perder peso de forma saludable', 8, 1500, 120, 150, 50, true, 'system'),
('550e8400-e29b-41d4-a716-446655440002', NULL, 'Plan de Mantenimiento', 'Plan equilibrado para mantener peso actual', 4, 2000, 150, 200, 70, true, 'system'),
('550e8400-e29b-41d4-a716-446655440003', NULL, 'Plan de Ganancia Muscular', 'Plan alto en proteínas para ganar masa muscular', 12, 2500, 200, 250, 80, true, 'system');

-- Insert sample meals for weight loss plan
INSERT INTO meals (plan_id, day_of_week, meal_type, name, description, ingredients, instructions, calories, protein_grams, carbs_grams, fat_grams, prep_time_minutes, difficulty_level) VALUES
-- Monday
('550e8400-e29b-41d4-a716-446655440001', 1, 'breakfast', 'Avena con Frutas', 'Desayuno energético y nutritivo', 
 '[{"name": "Avena", "quantity": "50g"}, {"name": "Plátano", "quantity": "1 mediano"}, {"name": "Arándanos", "quantity": "50g"}, {"name": "Leche de almendras", "quantity": "200ml"}]',
 '["Cocinar la avena con leche de almendras", "Agregar frutas picadas", "Servir caliente"]',
 320, 12, 55, 8, 10, 'easy'),

('550e8400-e29b-41d4-a716-446655440001', 1, 'lunch', 'Ensalada de Pollo', 'Almuerzo ligero y proteico',
 '[{"name": "Pechuga de pollo", "quantity": "150g"}, {"name": "Lechuga mixta", "quantity": "100g"}, {"name": "Tomate cherry", "quantity": "100g"}, {"name": "Aguacate", "quantity": "1/2 pieza"}, {"name": "Aceite de oliva", "quantity": "1 cdta"}]',
 '["Cocinar el pollo a la plancha", "Mezclar vegetales", "Agregar aguacate y aliñar"]',
 380, 35, 15, 18, 15, 'easy'),

('550e8400-e29b-41d4-a716-446655440001', 1, 'dinner', 'Salmón con Verduras', 'Cena rica en omega-3',
 '[{"name": "Filete de salmón", "quantity": "120g"}, {"name": "Brócoli", "quantity": "150g"}, {"name": "Calabacín", "quantity": "100g"}, {"name": "Aceite de oliva", "quantity": "1 cdta"}]',
 '["Cocinar salmón al horno", "Saltear verduras", "Servir juntos"]',
 350, 30, 12, 20, 20, 'medium'),

('550e8400-e29b-41d4-a716-446655440001', 1, 'snack_1', 'Yogur Griego', 'Snack proteico',
 '[{"name": "Yogur griego natural", "quantity": "150g"}, {"name": "Nueces", "quantity": "10g"}]',
 '["Servir yogur", "Agregar nueces picadas"]',
 180, 15, 8, 8, 2, 'easy'),

('550e8400-e29b-41d4-a716-446655440001', 1, 'snack_2', 'Manzana con Almendras', 'Snack natural',
 '[{"name": "Manzana", "quantity": "1 mediana"}, {"name": "Almendras", "quantity": "15g"}]',
 '["Cortar manzana", "Servir con almendras"]',
 170, 5, 20, 8, 2, 'easy');
