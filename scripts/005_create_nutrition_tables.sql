-- Create detailed nutrition tables for premium features

-- Ingredients master table
CREATE TABLE IF NOT EXISTS ingredients (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100), -- 'protein', 'carbs', 'fats', 'vegetables', 'fruits', etc.
  calories_per_100g DECIMAL(6,2),
  protein_per_100g DECIMAL(6,2),
  carbs_per_100g DECIMAL(6,2),
  fat_per_100g DECIMAL(6,2),
  fiber_per_100g DECIMAL(6,2),
  sugar_per_100g DECIMAL(6,2),
  sodium_per_100g DECIMAL(6,2),
  common_serving_size DECIMAL(6,2), -- in grams
  common_serving_name VARCHAR(100), -- 'cup', 'piece', 'tablespoon', etc.
  allergens TEXT[], -- array of allergens
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Recipes table
CREATE TABLE IF NOT EXISTS recipes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  meal_type VARCHAR(50), -- 'breakfast', 'lunch', 'dinner', 'snack'
  difficulty_level INTEGER DEFAULT 1, -- 1-5 scale
  prep_time_minutes INTEGER,
  cook_time_minutes INTEGER,
  servings INTEGER DEFAULT 1,
  instructions JSONB, -- array of step-by-step instructions
  tips TEXT,
  image_url TEXT,
  total_calories DECIMAL(8,2),
  total_protein DECIMAL(6,2),
  total_carbs DECIMAL(6,2),
  total_fat DECIMAL(6,2),
  total_fiber DECIMAL(6,2),
  is_premium BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Recipe ingredients junction table
CREATE TABLE IF NOT EXISTS recipe_ingredients (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  recipe_id UUID REFERENCES recipes(id) ON DELETE CASCADE,
  ingredient_id UUID REFERENCES ingredients(id) ON DELETE CASCADE,
  quantity DECIMAL(8,2) NOT NULL,
  unit VARCHAR(50) NOT NULL, -- 'grams', 'cups', 'pieces', etc.
  notes TEXT
);

-- Meal substitutions table
CREATE TABLE IF NOT EXISTS meal_substitutions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  original_recipe_id UUID REFERENCES recipes(id) ON DELETE CASCADE,
  substitute_recipe_id UUID REFERENCES recipes(id) ON DELETE CASCADE,
  reason VARCHAR(100), -- 'dietary_restriction', 'preference', 'availability'
  similarity_score DECIMAL(3,2) -- 0.00 to 1.00
);

-- User meal plans (weekly/monthly)
CREATE TABLE IF NOT EXISTS user_meal_plans (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  plan_name VARCHAR(255) NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  target_calories INTEGER,
  target_protein INTEGER,
  target_carbs INTEGER,
  target_fat INTEGER,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Daily meal assignments
CREATE TABLE IF NOT EXISTS daily_meals (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  meal_plan_id UUID REFERENCES user_meal_plans(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  meal_type VARCHAR(50) NOT NULL,
  recipe_id UUID REFERENCES recipes(id),
  custom_notes TEXT,
  is_completed BOOLEAN DEFAULT FALSE,
  completed_at TIMESTAMP WITH TIME ZONE
);

-- Shopping lists
CREATE TABLE IF NOT EXISTS shopping_lists (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  meal_plan_id UUID REFERENCES user_meal_plans(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  week_start_date DATE,
  is_generated BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Shopping list items
CREATE TABLE IF NOT EXISTS shopping_list_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  shopping_list_id UUID REFERENCES shopping_lists(id) ON DELETE CASCADE,
  ingredient_id UUID REFERENCES ingredients(id),
  custom_item_name VARCHAR(255), -- for items not in ingredients table
  quantity DECIMAL(8,2) NOT NULL,
  unit VARCHAR(50) NOT NULL,
  category VARCHAR(100),
  is_purchased BOOLEAN DEFAULT FALSE,
  estimated_price DECIMAL(8,2)
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_ingredients_category ON ingredients(category);
CREATE INDEX IF NOT EXISTS idx_recipes_meal_type ON recipes(meal_type);
CREATE INDEX IF NOT EXISTS idx_recipes_is_premium ON recipes(is_premium);
CREATE INDEX IF NOT EXISTS idx_daily_meals_date ON daily_meals(date);
CREATE INDEX IF NOT EXISTS idx_daily_meals_meal_plan ON daily_meals(meal_plan_id);
CREATE INDEX IF NOT EXISTS idx_user_meal_plans_user_id ON user_meal_plans(user_id);
CREATE INDEX IF NOT EXISTS idx_user_meal_plans_active ON user_meal_plans(is_active);

-- Enable RLS
ALTER TABLE recipes ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_meal_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_meals ENABLE ROW LEVEL SECURITY;
ALTER TABLE shopping_lists ENABLE ROW LEVEL SECURITY;
ALTER TABLE shopping_list_items ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Anyone can view non-premium recipes" ON recipes
  FOR SELECT USING (NOT is_premium OR auth.uid() IS NOT NULL);

CREATE POLICY "Users can view their meal plans" ON user_meal_plans
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their meal plans" ON user_meal_plans
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can view their daily meals" ON daily_meals
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM user_meal_plans 
      WHERE id = meal_plan_id AND user_id = auth.uid()
    )
  );

CREATE POLICY "Users can manage their daily meals" ON daily_meals
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM user_meal_plans 
      WHERE id = meal_plan_id AND user_id = auth.uid()
    )
  );

CREATE POLICY "Users can view their shopping lists" ON shopping_lists
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their shopping lists" ON shopping_lists
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can view their shopping list items" ON shopping_list_items
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM shopping_lists 
      WHERE id = shopping_list_id AND user_id = auth.uid()
    )
  );

CREATE POLICY "Users can manage their shopping list items" ON shopping_list_items
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM shopping_lists 
      WHERE id = shopping_list_id AND user_id = auth.uid()
    )
  );
