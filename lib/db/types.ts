import { InferSelectModel } from 'drizzle-orm';
import * as schema from './schema';

// These types reflect the Drizzle schema (camelCase)
export type Profile = InferSelectModel<typeof schema.profiles>;
export type Post = InferSelectModel<typeof schema.posts>;
export type Category = InferSelectModel<typeof schema.categories>;
export type ClassType = InferSelectModel<typeof schema.classTypes>;
export type Curriculum = InferSelectModel<typeof schema.curriculums>;

// Since we use Supabase JS client, we need to map the snake_case results if we want to use Drizzle types
// OR we define types that match the Supabase output (snake_case)
// For Sprint 1, we will define the Supabase-specific types to avoid expensive transformations.

export interface SupabaseProfile {
  id: string;
  full_name: string;
  display_name: string | null;
  avatar_url: string | null;
  role: string;
  bio: string | null;
  instagram_url: string | null;
  facebook_url: string | null;
  metadata: any;
}

export interface SupabasePost {
  id: string;
  slug: string;
  type: string;
  status: string;
  visibility: string;
  title_vi: string;
  title_en: string | null;
  excerpt_vi: string | null;
  excerpt_en: string | null;
  body_vi: any;
  body_en: any;
  cover_image_url: string | null;
  meta_title?: string | null;
  meta_description?: string | null;
  og_image_url?: string | null;
  author_id: string | null;
  published_at: string | null;
  created_at: string;
  // Joins
  author?: SupabaseProfile | null;
}

export interface SupabaseClassType {
  id: string;
  slug: string;
  name_vi: string;
  name_en: string | null;
  description_vi: string | null;
  description_en: string | null;
  level: string | null;
  duration_min: number;
  max_capacity: number;
  default_price: string | null;
  default_price_usd: string | null;
  image_url: string | null;
  is_active: boolean;
}

export interface SupabaseCurriculum {
  id: string;
  title_vi: string;
  title_en: string | null;
  description_vi: string | null;
  description_en: string | null;
  type: string;
  status: string;
  cover_image_url: string | null;
  language: string;
}

export interface SupabaseClassSession {
  id: string;
  teacher_id: string | null;
  title_override: string | null;
  format: 'online' | 'offline' | 'hybrid';
  status: 'scheduled' | 'ongoing' | 'completed' | 'cancelled';
  start_at: string;
  end_at: string;
  timezone: string;
  location_name: string | null;
  location_address: string | null;
  zoom_meeting_id: string | null;
  zoom_join_url: string | null;
  max_capacity: number;
  current_booking: number;
  price: string | null;
  price_usd: string | null;
  is_cancelled: boolean;
  cancel_reason: string | null;
  created_at: string;
  updated_at: string;
  // Joins
  class_type?: SupabaseClassType;
  teacher?: SupabaseProfile | null;
}

export interface SupabaseYttCohort {
  id: string;
  slug: string;
  name_vi: string;
  name_en: string | null;
  curriculum_id: string | null;
  start_date: string | null;
  end_date: string | null;
  status: string;
  price: string | null;
  price_usd: string | null;
  max_students: number;
  description_vi: string | null;
  description_en: string | null;
  created_at: string;
  updated_at: string;
  // Joins
  curriculum?: SupabaseCurriculum | null;
}

export interface SupabaseBooking {
  id: string;
  session_id: string;
  student_id: string;
  status: 'confirmed' | 'cancelled' | 'attended' | 'no_show';
  booking_source: string;
  notes: string | null;
  cancel_reason: string | null;
  cancelled_at: string | null;
  created_at: string;
  updated_at: string;
  // Joins
  session?: SupabaseClassSession;
  student?: SupabaseProfile;
}

export interface SupabaseAttendance {
  id: string;
  booking_id: string | null;
  session_id: string;
  student_id: string;
  status: 'present' | 'late' | 'absent_excused' | 'absent';
  late_minutes: number;
  notes: string | null;
  marked_at: string;
  marked_by: string | null;
}

export interface SupabaseWaitlist {
  id: string;
  session_id: string;
  student_id: string;
  position: number;
  notified: boolean;
  created_at: string;
}
