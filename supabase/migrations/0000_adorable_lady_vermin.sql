CREATE TYPE "public"."class_level" AS ENUM('all', 'beginner', 'intermediate', 'advanced');--> statement-breakpoint
CREATE TYPE "public"."curriculum_status" AS ENUM('draft', 'active', 'archived');--> statement-breakpoint
CREATE TYPE "public"."curriculum_type" AS ENUM('personal_plan', 'group_plan', 'template', 'ytt');--> statement-breakpoint
CREATE TYPE "public"."experience_level" AS ENUM('beginner', 'intermediate', 'advanced');--> statement-breakpoint
CREATE TYPE "public"."gender" AS ENUM('male', 'female', 'other', 'prefer_not');--> statement-breakpoint
CREATE TYPE "public"."post_status" AS ENUM('draft', 'scheduled', 'published', 'archived');--> statement-breakpoint
CREATE TYPE "public"."post_type" AS ENUM('article', 'video', 'audio', 'gallery');--> statement-breakpoint
CREATE TYPE "public"."role" AS ENUM('student', 'ytt_student', 'teacher', 'admin');--> statement-breakpoint
CREATE TYPE "public"."visibility" AS ENUM('public', 'members_only', 'ytt_only');--> statement-breakpoint
CREATE TABLE "categories" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"slug" text NOT NULL,
	"name_vi" text NOT NULL,
	"name_en" text,
	"description" text,
	"color" text,
	"sort_order" integer DEFAULT 0,
	CONSTRAINT "categories_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "class_types" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"slug" text NOT NULL,
	"name_vi" text NOT NULL,
	"name_en" text,
	"description_vi" text,
	"description_en" text,
	"level" text,
	"duration_min" integer NOT NULL,
	"max_capacity" integer DEFAULT 10 NOT NULL,
	"default_price" numeric(12, 0),
	"default_price_usd" numeric(8, 2),
	"color" text,
	"image_url" text,
	"is_active" boolean DEFAULT true,
	"created_at" timestamp with time zone DEFAULT now(),
	CONSTRAINT "class_types_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "curriculums" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"title_vi" text NOT NULL,
	"title_en" text,
	"description_vi" text,
	"description_en" text,
	"type" text NOT NULL,
	"status" text DEFAULT 'draft' NOT NULL,
	"cover_image_url" text,
	"language" text DEFAULT 'vi',
	"created_by" uuid,
	"is_template" boolean DEFAULT false,
	"template_name" text,
	"created_at" timestamp with time zone DEFAULT now(),
	"updated_at" timestamp with time zone DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "post_categories" (
	"post_id" uuid,
	"category_id" uuid
);
--> statement-breakpoint
CREATE TABLE "posts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"slug" text NOT NULL,
	"type" text NOT NULL,
	"status" text DEFAULT 'draft' NOT NULL,
	"visibility" text DEFAULT 'public' NOT NULL,
	"title_vi" text NOT NULL,
	"title_en" text,
	"excerpt_vi" text,
	"excerpt_en" text,
	"body_vi" jsonb,
	"body_en" jsonb,
	"cover_image_url" text,
	"video_url" text,
	"audio_url" text,
	"video_duration" integer,
	"meta_title_vi" text,
	"meta_title_en" text,
	"meta_desc_vi" text,
	"meta_desc_en" text,
	"og_image_url" text,
	"author_id" uuid,
	"read_time_min" integer,
	"view_count" integer DEFAULT 0,
	"published_at" timestamp with time zone,
	"scheduled_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now(),
	"updated_at" timestamp with time zone DEFAULT now(),
	CONSTRAINT "posts_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "profiles" (
	"id" uuid PRIMARY KEY NOT NULL,
	"full_name" text NOT NULL,
	"display_name" text,
	"avatar_url" text,
	"phone" text,
	"date_of_birth" date,
	"gender" text,
	"country" text DEFAULT 'VN',
	"timezone" text DEFAULT 'Asia/Ho_Chi_Minh',
	"language" text DEFAULT 'vi',
	"role" text DEFAULT 'student' NOT NULL,
	"bio" text,
	"health_notes" text,
	"goals" text[],
	"experience_level" text,
	"instagram_url" text,
	"facebook_url" text,
	"is_active" boolean DEFAULT true,
	"created_at" timestamp with time zone DEFAULT now(),
	"updated_at" timestamp with time zone DEFAULT now()
);
--> statement-breakpoint
ALTER TABLE "curriculums" ADD CONSTRAINT "curriculums_created_by_profiles_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."profiles"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "post_categories" ADD CONSTRAINT "post_categories_post_id_posts_id_fk" FOREIGN KEY ("post_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "post_categories" ADD CONSTRAINT "post_categories_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "posts" ADD CONSTRAINT "posts_author_id_profiles_id_fk" FOREIGN KEY ("author_id") REFERENCES "public"."profiles"("id") ON DELETE no action ON UPDATE no action;