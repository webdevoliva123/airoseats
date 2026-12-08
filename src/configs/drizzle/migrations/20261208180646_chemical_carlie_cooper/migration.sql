CREATE SEQUENCE "public"."city_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 9223372036854775807 START WITH 1 CACHE 1;--> statement-breakpoint
CREATE TABLE "city" (
	"id" varchar(30) PRIMARY KEY DEFAULT 'CTY_ID_' || LPAD(nextval('city_id_seq')::text, 3, '0'),
	"name" varchar(255) NOT NULL,
	"code" varchar(5) NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"last_modified" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "city_name_length_check" CHECK (char_length("name") >= 2),
	CONSTRAINT "city_code_length_check" CHECK (char_length("code") = 2)
);
