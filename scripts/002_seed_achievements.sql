-- Insert default achievements
INSERT INTO achievements (name, description, icon, category, requirement_type, requirement_value, points_reward, is_premium) VALUES
('First Steps', 'Complete your first day of meals', '🎯', 'milestone', 'total_meals', 5, 50, false),
('Week Warrior', 'Maintain a 7-day streak', '🔥', 'streak', 'days_streak', 7, 100, false),
('Consistency King', 'Complete 30 days of meals', '👑', 'milestone', 'total_meals', 150, 500, false),
('Month Master', 'Maintain a 30-day streak', '🏆', 'streak', 'days_streak', 30, 1000, true),
('Dedication Diamond', 'Maintain a 100-day streak', '💎', 'streak', 'days_streak', 100, 5000, true),
('Meal Perfectionist', 'Complete 500 total meals', '⭐', 'milestone', 'total_meals', 500, 2000, true),
('Health Hero', 'Complete 1000 total meals', '🦸', 'milestone', 'total_meals', 1000, 10000, true),
('Early Bird', 'Complete breakfast 10 days in a row', '🌅', 'special', 'days_streak', 10, 200, false),
('Hydration Master', 'Drink 8 glasses of water for 7 days', '💧', 'special', 'days_streak', 7, 150, false),
('Goal Crusher', 'Reach your weight goal', '🎯', 'milestone', 'weight_goal', 1, 2000, true);
