CREATE TABLE "airplane" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"model_number" varchar(255) NOT NULL,
	"capacity" integer NOT NULL
);
