import {
  pgTable,
  uuid,
  text,
  timestamp,
  boolean,
  integer,
  numeric,
  jsonb,
  date,
  pgEnum,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

// Enums from Spec
export const roleEnum = pgEnum("role", ["student", "ytt_student", "teacher", "admin"]);
export const genderEnum = pgEnum("gender", ["male", "female", "other", "prefer_not"]);
export const experienceLevelEnum = pgEnum("experience_level", ["beginner", "intermediate", "advanced"]);
export const postTypeEnum = pgEnum("post_type", ["article", "video", "audio", "gallery"]);
export const postStatusEnum = pgEnum("post_status", ["draft", "scheduled", "published", "archived"]);
export const visibilityEnum = pgEnum("visibility", ["public", "members_only", "ytt_only"]);
export const classLevelEnum = pgEnum("class_level", ["all", "beginner", "intermediate", "advanced"]);
export const curriculumTypeEnum = pgEnum("curriculum_type", ["personal_plan", "group_plan", "template", "ytt"]);
export const curriculumStatusEnum = pgEnum("curriculum_status", ["draft", "active", "archived"]);

export const profiles = pgTable("profiles", {
  id: uuid("id").primaryKey().notNull(), // References auth.users(id)
  fullName: text("full_name").notNull(),
  displayName: text("display_name"),
  avatarUrl: text("avatar_url"),
  phone: text("phone"),
  dateOfBirth: date("date_of_birth"),
  gender: text("gender"),
  country: text("country").default("VN"),
  timezone: text("timezone").default("Asia/Ho_Chi_Minh"),
  language: text("language").default("vi"),
  role: text("role").default("student").notNull(),
  bio: text("bio"),
  healthNotes: text("health_notes"),
  goals: text("goals").array(),
  experienceLevel: text("experience_level"),
  instagramUrl: text("instagram_url"),
  facebookUrl: text("facebook_url"),
  metadata: jsonb("metadata").default({}),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

export const categories = pgTable("categories", {
  id: uuid("id").defaultRandom().primaryKey(),
  slug: text("slug").unique().notNull(),
  nameVi: text("name_vi").notNull(),
  nameEn: text("name_en"),
  description: text("description"),
  color: text("color"),
  sortOrder: integer("sort_order").default(0),
});

export const posts = pgTable("posts", {
  id: uuid("id").defaultRandom().primaryKey(),
  slug: text("slug").unique().notNull(),
  type: text("type").notNull(), // article, video, etc.
  status: text("status").default("draft").notNull(),
  visibility: text("visibility").default("public").notNull(),
  
  // Bilingual content
  titleVi: text("title_vi").notNull(),
  titleEn: text("title_en"),
  excerptVi: text("excerpt_vi"),
  excerptEn: text("excerpt_en"),
  bodyVi: jsonb("body_vi"),
  bodyEn: jsonb("body_en"),

  // Media
  coverImageUrl: text("cover_image_url"),
  videoUrl: text("video_url"),
  audioUrl: text("audio_url"),
  videoDuration: integer("video_duration"),

  // SEO
  metaTitleVi: text("meta_title_vi"),
  metaTitleEn: text("meta_title_en"),
  metaDescVi: text("meta_desc_vi"),
  metaDescEn: text("meta_desc_en"),
  ogImageUrl: text("og_image_url"),

  // Metadata
  authorId: uuid("author_id").references(() => profiles.id),
  readTimeMin: integer("read_time_min"),
  viewCount: integer("view_count").default(0),
  publishedAt: timestamp("published_at", { withTimezone: true }),
  scheduledAt: timestamp("scheduled_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

export const postCategories = pgTable("post_categories", {
  postId: uuid("post_id").references(() => posts.id, { onDelete: 'cascade' }),
  categoryId: uuid("category_id").references(() => categories.id, { onDelete: 'cascade' }),
}, (t) => ({
  pk: sql`PRIMARY KEY (${t.postId}, ${t.categoryId})`,
}));

export const classTypes = pgTable("class_types", {
  id: uuid("id").defaultRandom().primaryKey(),
  slug: text("slug").unique().notNull(),
  nameVi: text("name_vi").notNull(),
  nameEn: text("name_en"),
  descriptionVi: text("description_vi"),
  descriptionEn: text("description_en"),
  level: text("level"),
  durationMin: integer("duration_min").notNull(),
  maxCapacity: integer("max_capacity").default(10).notNull(),
  defaultPrice: numeric("default_price", { precision: 12, scale: 0 }),
  defaultPriceUsd: numeric("default_price_usd", { precision: 8, scale: 2 }),
  color: text("color"),
  imageUrl: text("image_url"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

export const curriculums = pgTable("curriculums", {
  id: uuid("id").defaultRandom().primaryKey(),
  titleVi: text("title_vi").notNull(),
  titleEn: text("title_en"),
  descriptionVi: text("description_vi"),
  descriptionEn: text("description_en"),
  type: text("type").notNull(),
  status: text("status").default("draft").notNull(),
  coverImageUrl: text("cover_image_url"),
  language: text("language").default("vi"),
  createdBy: uuid("created_by").references(() => profiles.id),
  isTemplate: boolean("is_template").default(false),
  templateName: text("template_name"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

export const classSessions = pgTable("class_sessions", {
  id: uuid("id").defaultRandom().primaryKey(),
  classTypeId: uuid("class_type_id").references(() => classTypes.id),
  teacherId: uuid("teacher_id").references(() => profiles.id),
  titleOverride: text("title_override"),
  format: text("format").notNull(), // online, offline, hybrid
  status: text("status").default("scheduled").notNull(), // scheduled, ongoing, completed, cancelled
  startAt: timestamp("start_at", { withTimezone: true }).notNull(),
  endAt: timestamp("end_at", { withTimezone: true }).notNull(),
  timezone: text("timezone").default("Asia/Ho_Chi_Minh"),
  locationName: text("location_name"),
  locationAddress: text("location_address"),
  zoomMeetingId: text("zoom_meeting_id"),
  zoomJoinUrl: text("zoom_join_url"),
  maxCapacity: integer("max_capacity").notNull(),
  currentBooking: integer("current_booking").default(0),
  price: numeric("price", { precision: 12, scale: 0 }),
  priceUsd: numeric("price_usd", { precision: 8, scale: 2 }),
  isCancelled: boolean("is_cancelled").default(false),
  cancelReason: text("cancel_reason"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

export const yttCohorts = pgTable("ytt_cohorts", {
  id: uuid("id").defaultRandom().primaryKey(),
  slug: text("slug").unique().notNull(),
  nameVi: text("name_vi").notNull(),
  nameEn: text("name_en"),
  curriculumId: uuid("curriculum_id").references(() => curriculums.id),
  startDate: date("start_date"),
  endDate: date("end_date"),
  status: text("status").default("draft").notNull(), // draft, upcoming, active, completed
  price: numeric("price", { precision: 12, scale: 0 }),
  priceUsd: numeric("price_usd", { precision: 8, scale: 2 }),
  maxStudents: integer("max_students").default(30),
  descriptionVi: text("description_vi"),
  descriptionEn: text("description_en"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

export const bookings = pgTable("bookings", {
  id: uuid("id").defaultRandom().primaryKey(),
  sessionId: uuid("session_id").references(() => classSessions.id).notNull(),
  studentId: uuid("student_id").references(() => profiles.id).notNull(),
  status: text("status").default("confirmed").notNull(), // pending, confirmed, cancelled, attended, no_show
  bookingSource: text("booking_source").default("platform"), // platform, teacher_manual, import
  notes: text("notes"),
  cancelReason: text("cancel_reason"),
  cancelledAt: timestamp("cancelled_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

export const attendance = pgTable("attendance", {
  id: uuid("id").defaultRandom().primaryKey(),
  bookingId: uuid("booking_id").references(() => bookings.id).unique(),
  sessionId: uuid("session_id").references(() => classSessions.id).notNull(),
  studentId: uuid("student_id").references(() => profiles.id).notNull(),
  status: text("status").notNull(), // present, late, absent_excused, absent
  lateMinutes: integer("late_minutes").default(0),
  notes: text("notes"),
  markedAt: timestamp("marked_at", { withTimezone: true }).defaultNow(),
  markedBy: uuid("marked_by").references(() => profiles.id),
});

export const waitlist = pgTable("waitlist", {
  id: uuid("id").defaultRandom().primaryKey(),
  sessionId: uuid("session_id").references(() => classSessions.id).notNull(),
  studentId: uuid("student_id").references(() => profiles.id).notNull(),
  position: integer("position").notNull(),
  notified: boolean("notified").default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});
