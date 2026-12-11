ALTER TABLE "order_items" ADD COLUMN "weight_g" integer;--> statement-breakpoint
ALTER TABLE "order_items" ADD COLUMN "length_cm" integer;--> statement-breakpoint
ALTER TABLE "order_items" ADD COLUMN "width_cm" integer;--> statement-breakpoint
ALTER TABLE "order_items" ADD COLUMN "height_cm" integer;--> statement-breakpoint
ALTER TABLE "order_items" ADD COLUMN "pieces_per_unit" integer;--> statement-breakpoint
ALTER TABLE "orders" ADD COLUMN "shipping_service_id" text;--> statement-breakpoint
ALTER TABLE "orders" ADD COLUMN "shipping_number" text;--> statement-breakpoint
ALTER TABLE "orders" ADD COLUMN "shipping_complement" text;--> statement-breakpoint
ALTER TABLE "orders" ADD COLUMN "shipping_district" text;--> statement-breakpoint
ALTER TABLE "orders" ADD COLUMN "shipping_recipient_document_enc" text;--> statement-breakpoint
ALTER TABLE "orders" ADD COLUMN "shipping_submission" jsonb;