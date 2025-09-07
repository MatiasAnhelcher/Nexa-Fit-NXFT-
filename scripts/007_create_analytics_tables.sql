-- Create analytics and tracking tables for premium insights

-- User metrics snapshots (weekly/monthly aggregations)
CREATE TABLE IF NOT EXISTS user_metrics_snapshots (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  snapshot_date DATE NOT NULL,
  period_type VARCHAR(20) NOT NULL, -- 'weekly', 'monthly', 'quarterly'
  
  -- Completion metrics
  total_days INTEGER DEFAULT 0,
  completed_days INTEGER DEFAULT 0,
  completion_rate DECIMAL(5,2) DEFAULT 0,
  
  -- Meal-specific metrics
  breakfast_completion_rate DECIMAL(5,2) DEFAULT 0,
  lunch_completion_rate DECIMAL(5,2) DEFAULT 0,
  dinner_completion_rate DECIMAL(5,2) DEFAULT 0,
  snack_completion_rate DECIMAL(5,2) DEFAULT 0,
  
  -- Nutrition metrics
  avg_daily_calories DECIMAL(8,2) DEFAULT 0,
  avg_daily_protein DECIMAL(6,2) DEFAULT 0,
  avg_daily_carbs DECIMAL(6,2) DEFAULT 0,
  avg_daily_fat DECIMAL(6,2) DEFAULT 0,
  
  -- Streak metrics
  longest_streak_in_period INTEGER DEFAULT 0,
  streak_breaks INTEGER DEFAULT 0,
  
  -- Behavioral patterns
  most_missed_meal_type VARCHAR(50),
  best_day_of_week VARCHAR(20),
  worst_day_of_week VARCHAR(20),
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User behavior patterns
CREATE TABLE IF NOT EXISTS user_behavior_patterns (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  pattern_type VARCHAR(50) NOT NULL, -- 'meal_timing', 'completion_trend', 'difficulty_preference'
  pattern_data JSONB NOT NULL,
  confidence_score DECIMAL(3,2) DEFAULT 0, -- 0.00 to 1.00
  identified_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_updated TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Goal tracking
CREATE TABLE IF NOT EXISTS user_goals (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  goal_type VARCHAR(50) NOT NULL, -- 'weight_loss', 'muscle_gain', 'maintenance', 'custom'
  target_value DECIMAL(8,2),
  current_value DECIMAL(8,2),
  unit VARCHAR(20), -- 'kg', 'lbs', 'days', 'percentage'
  target_date DATE,
  status VARCHAR(20) DEFAULT 'active', -- 'active', 'completed', 'paused', 'cancelled'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Progress milestones
CREATE TABLE IF NOT EXISTS progress_milestones (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  milestone_type VARCHAR(50) NOT NULL, -- 'streak', 'weight', 'completion', 'custom'
  title VARCHAR(255) NOT NULL,
  description TEXT,
  target_value DECIMAL(8,2),
  achieved_value DECIMAL(8,2),
  achieved_at TIMESTAMP WITH TIME ZONE,
  is_achieved BOOLEAN DEFAULT FALSE,
  celebration_shown BOOLEAN DEFAULT FALSE
);

-- Weekly challenges
CREATE TABLE IF NOT EXISTS weekly_challenges (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  week_start_date DATE NOT NULL,
  challenge_type VARCHAR(50) NOT NULL, -- 'completion', 'streak', 'nutrition', 'variety'
  title VARCHAR(255) NOT NULL,
  description TEXT,
  target_value DECIMAL(8,2),
  current_progress DECIMAL(8,2) DEFAULT 0,
  is_completed BOOLEAN DEFAULT FALSE,
  reward_points INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_user_metrics_snapshots_user_period ON user_metrics_snapshots(user_id, period_type, snapshot_date);
CREATE INDEX IF NOT EXISTS idx_user_behavior_patterns_user_type ON user_behavior_patterns(user_id, pattern_type);
CREATE INDEX IF NOT EXISTS idx_user_goals_user_status ON user_goals(user_id, status);
CREATE INDEX IF NOT EXISTS idx_progress_milestones_user_achieved ON progress_milestones(user_id, is_achieved);
CREATE INDEX IF NOT EXISTS idx_weekly_challenges_user_week ON weekly_challenges(user_id, week_start_date);

-- Enable RLS
ALTER TABLE user_metrics_snapshots ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_behavior_patterns ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_goals ENABLE ROW LEVEL SECURITY;
ALTER TABLE progress_milestones ENABLE ROW LEVEL SECURITY;
ALTER TABLE weekly_challenges ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view their own metrics" ON user_metrics_snapshots
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can view their own behavior patterns" ON user_behavior_patterns
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own goals" ON user_goals
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can view their own milestones" ON progress_milestones
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can view their own challenges" ON weekly_challenges
  FOR SELECT USING (auth.uid() = user_id);
