ALTER TABLE "blogs" DROP CONSTRAINT "blogs_author_id_users_id_fk";
--> statement-breakpoint
ALTER TABLE "blogs" ADD COLUMN "date" date DEFAULT 'now()' NOT NULL;--> statement-breakpoint
ALTER TABLE "blogs" DROP COLUMN "author_id";--> statement-breakpoint
ALTER TABLE "tcgs" DROP COLUMN "image_url";