-- Seed subscription plans
INSERT INTO subscription_plans (name, description, stripe_price_id, stripe_product_id, price_amount, billing_interval, trial_period_days, features) VALUES
('NexaFit Premium Mensual', 'Acceso completo a todas las funciones premium de NexaFit', 'price_nexafit_premium_monthly', 'prod_nexafit_premium', 999, 'month', 7, 
'[
  "Coach AI ilimitado con análisis avanzado",
  "Planes nutricionales personalizados",
  "Análisis de fotos de comida",
  "Reportes y analytics detallados",
  "Sincronización multi-dispositivo",
  "Acceso a recetas premium",
  "Soporte prioritario",
  "Exportación de datos"
]'),

('NexaFit Premium Anual', 'Acceso completo anual con 33% de descuento', 'price_nexafit_premium_yearly', 'prod_nexafit_premium', 7999, 'year', 7,
'[
  "Coach AI ilimitado con análisis avanzado",
  "Planes nutricionales personalizados", 
  "Análisis de fotos de comida",
  "Reportes y analytics detallados",
  "Sincronización multi-dispositivo",
  "Acceso a recetas premium",
  "Soporte prioritario",
  "Exportación de datos",
  "33% de descuento vs plan mensual"
]'),

('NexaFit Familiar', 'Plan familiar para hasta 6 usuarios', 'price_nexafit_family_yearly', 'prod_nexafit_family', 12999, 'year', 7,
'[
  "Todas las funciones premium",
  "Hasta 6 cuentas de usuario",
  "Dashboard familiar compartido",
  "Planes nutricionales individualizados",
  "Competencias familiares",
  "Soporte prioritario familiar",
  "Gestión parental de contenido"
]');

-- Seed sample coupon codes
INSERT INTO coupon_codes (code, discount_type, discount_value, max_redemptions, expires_at, is_active) VALUES
('WELCOME50', 'percentage', 50, 1000, NOW() + INTERVAL '30 days', true),
('NEWYEAR2024', 'percentage', 25, 500, NOW() + INTERVAL '60 days', true),
('STUDENT20', 'percentage', 20, NULL, NOW() + INTERVAL '365 days', true),
('FIRST10', 'fixed_amount', 1000, 100, NOW() + INTERVAL '14 days', true);
