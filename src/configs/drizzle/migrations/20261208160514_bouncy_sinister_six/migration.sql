CREATE SEQUENCE "public"."airplane_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1;--> statement-breakpoint
CREATE TABLE "airplane" (
	"id" varchar(30) PRIMARY KEY DEFAULT 'AIRP_ID_' || LPAD(nextval('airplane_id_seq')::text, 3, '0'),
	"model_number" varchar(255) NOT NULL,
	"capacity" integer NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"last_modified" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "airplane_model_number_length_check" CHECK (char_length("model_number") >= 2),
	CONSTRAINT "airplane_capacity_check" CHECK ("capacity" > 0 AND "capacity" <= 500)
);
