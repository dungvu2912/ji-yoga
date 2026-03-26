-- Seed 'My Trầm' Teacher Profile
-- This script updates the 'My Trầm' profile with dynamic content for the About page.

-- Note: Ensure a profile with display_name 'My Trầm' exists first.
-- If not, you might need to insert it first or adjust the WHERE clause to match her ID.

UPDATE profiles 
SET 
  bio = 'Hành trình của tôi bắt đầu không phải từ một phòng tập yoga sang trọng, mà từ những khoảnh khắc tĩnh lặng giữa nhịp sống hối hả. Tôi tìm thấy yoga khi bản thân đang tìm kiếm một sự cân bằng giữa tâm trí và cơ thể. The Organic Editorial ra đời như một không gian để chia sẻ sự tĩnh lặng đó.',
  instagram_url = 'https://instagram.com/mytramyoga',
  facebook_url = 'https://facebook.com/mytramyoga',
  metadata = '{
    "philosophy": {
      "pillar1": { "title": "Sự Tĩnh Lặng", "desc": "Kiến tạo không gian để tâm trí được nghỉ ngơi giữa sự ồn ào của thế giới bên ngoài." },
      "pillar2": { "title": "Tính Hữu Cơ", "desc": "Tôn trọng sự phát triển tự nhiên của cơ thể và dòng chảy năng lượng bên trong bạn." },
      "pillar3": { "title": "Chánh Niệm", "desc": "Hiện diện trọn vẹn trong từng hơi thở, từng động tác và từng khoảnh khắc của cuộc sống." }
    },
    "timeline": [
      { "year": "2023", "title": "Advanced Hatha Yoga Certification", "org": "International Yoga Federation (IYF), Rishikesh" },
      { "year": "2021", "title": "Yoga Therapist Professional Diploma", "org": "Vietnam Yoga Healthcare Academy" },
      { "year": "2018", "title": "YTT 200 Hours Yoga Alliance", "org": "Zen Yoga International Studio" }
    ]
  }'::jsonb
WHERE display_name = 'My Trầm';
