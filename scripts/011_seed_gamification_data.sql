-- Seed achievements
INSERT INTO achievements (name, description, icon, category, rarity, xp_reward, unlock_criteria) VALUES
-- Streak achievements
('Primera Racha', 'Completa tu primer día de plan nutricional', '🔥', 'streak', 'common', 50, '{"type": "streak", "value": 1}'),
('Semana Perfecta', 'Mantén una racha de 7 días consecutivos', '⭐', 'streak', 'rare', 200, '{"type": "streak", "value": 7}'),
('Mes Imparable', 'Mantén una racha de 30 días consecutivos', '👑', 'streak', 'epic', 1000, '{"type": "streak", "value": 30}'),
('Leyenda Nutricional', 'Mantén una racha de 100 días consecutivos', '🏆', 'streak', 'legendary', 5000, '{"type": "streak", "value": 100}'),

-- Completion achievements
('Primer Paso', 'Completa tu primera comida', '🍽️', 'completion', 'common', 25, '{"type": "meals_completed", "value": 1}'),
('Centenar', 'Completa 100 comidas', '💯', 'completion', 'rare', 500, '{"type": "meals_completed", "value": 100}'),
('Millar', 'Completa 1000 comidas', '🎯', 'completion', 'epic', 2000, '{"type": "meals_completed", "value": 1000}'),

-- Social achievements
('Primer Amigo', 'Conecta con tu primer amigo', '👥', 'social', 'common', 100, '{"type": "friends_count", "value": 1}'),
('Red Social', 'Conecta con 10 amigos', '🌐', 'social', 'rare', 300, '{"type": "friends_count", "value": 10}'),
('Influencer', 'Consigue 100 seguidores', '📈', 'social', 'epic', 1500, '{"type": "followers_count", "value": 100}'),

-- Special achievements
('Madrugador', 'Completa el desayuno antes de las 8 AM por 7 días', '🌅', 'special', 'rare', 400, '{"type": "early_breakfast", "days": 7, "time": "08:00"}'),
('Chef Casero', 'Completa 50 recetas diferentes', '👨‍🍳', 'special', 'epic', 800, '{"type": "unique_recipes", "value": 50}'),
('Explorador Nutricional', 'Prueba comidas de 10 categorías diferentes', '🗺️', 'special', 'rare', 600, '{"type": "food_categories", "value": 10}');

-- Seed leaderboards
INSERT INTO leaderboards (name, description, leaderboard_type, period_type) VALUES
('Racha Semanal', 'Los usuarios con las rachas más largas esta semana', 'weekly_streak', 'weekly'),
('Completación Mensual', 'Los usuarios con mayor tasa de completación este mes', 'monthly_completion', 'monthly'),
('XP Total', 'Los usuarios con más experiencia acumulada', 'all_time_xp', 'all_time'),
('Desafíos Ganados', 'Los usuarios que han ganado más desafíos', 'challenges_won', 'all_time');

-- Create functions for XP and level management
CREATE OR REPLACE FUNCTION award_xp(user_uuid UUID, xp_amount INTEGER, reason_text VARCHAR, description_text TEXT DEFAULT NULL)
RETURNS VOID AS $$
DECLARE
  current_level_record RECORD;
  new_total_xp INTEGER;
  new_level INTEGER;
  level_up BOOLEAN := FALSE;
BEGIN
  -- Get current user level info
  SELECT * INTO current_level_record FROM user_levels WHERE user_id = user_uuid;
  
  -- If no level record exists, create one
  IF current_level_record IS NULL THEN
    INSERT INTO user_levels (user_id, current_level, total_xp, xp_to_next_level, level_title)
    VALUES (user_uuid, 1, 0, 100, 'Principiante');
    
    SELECT * INTO current_level_record FROM user_levels WHERE user_id = user_uuid;
  END IF;
  
  -- Add XP transaction
  INSERT INTO xp_transactions (user_id, xp_amount, reason, description)
  VALUES (user_uuid, xp_amount, reason_text, description_text);
  
  -- Calculate new total XP
  new_total_xp := current_level_record.total_xp + xp_amount;
  new_level := current_level_record.current_level;
  
  -- Check for level up (simple formula: level * 100 XP per level)
  WHILE new_total_xp >= (new_level * 100) LOOP
    new_level := new_level + 1;
    level_up := TRUE;
  END LOOP;
  
  -- Update user level
  UPDATE user_levels 
  SET 
    total_xp = new_total_xp,
    current_level = new_level,
    xp_to_next_level = (new_level * 100) - new_total_xp,
    level_title = CASE 
      WHEN new_level >= 50 THEN 'Maestro Nutricional'
      WHEN new_level >= 25 THEN 'Experto'
      WHEN new_level >= 10 THEN 'Avanzado'
      WHEN new_level >= 5 THEN 'Intermedio'
      ELSE 'Principiante'
    END,
    updated_at = NOW()
  WHERE user_id = user_uuid;
  
  -- Create notification for level up
  IF level_up THEN
    INSERT INTO user_notifications (user_id, notification_type, title, message)
    VALUES (
      user_uuid, 
      'level_up', 
      '¡Subiste de nivel!', 
      'Felicidades, ahora eres nivel ' || new_level::TEXT
    );
  END IF;
END;
$$ LANGUAGE plpgsql;

-- Function to check and award achievements
CREATE OR REPLACE FUNCTION check_achievements(user_uuid UUID)
RETURNS VOID AS $$
DECLARE
  achievement_record RECORD;
  user_stats RECORD;
  criteria JSONB;
BEGIN
  -- Get user statistics
  SELECT 
    COALESCE(up.current_streak, 0) as current_streak,
    COALESCE(up.total_days_completed, 0) as total_days_completed,
    COALESCE(ul.total_xp, 0) as total_xp,
    COALESCE(ul.current_level, 1) as current_level
  INTO user_stats
  FROM user_profiles up
  FULL OUTER JOIN user_levels ul ON up.id = ul.user_id
  WHERE up.id = user_uuid OR ul.user_id = user_uuid;
  
  -- Check each achievement
  FOR achievement_record IN 
    SELECT a.* FROM achievements a 
    WHERE a.is_active = TRUE 
    AND NOT EXISTS (
      SELECT 1 FROM user_achievements ua 
      WHERE ua.user_id = user_uuid AND ua.achievement_id = a.id
    )
  LOOP
    criteria := achievement_record.unlock_criteria;
    
    -- Check streak achievements
    IF criteria->>'type' = 'streak' THEN
      IF user_stats.current_streak >= (criteria->>'value')::INTEGER THEN
        INSERT INTO user_achievements (user_id, achievement_id) 
        VALUES (user_uuid, achievement_record.id);
        
        PERFORM award_xp(user_uuid, achievement_record.xp_reward, 'achievement_unlocked', achievement_record.name);
        
        INSERT INTO user_notifications (user_id, notification_type, title, message)
        VALUES (
          user_uuid, 
          'achievement_unlocked', 
          '¡Logro desbloqueado!', 
          'Has conseguido: ' || achievement_record.name
        );
      END IF;
    END IF;
    
    -- Add more achievement type checks here as needed
  END LOOP;
END;
$$ LANGUAGE plpgsql;
