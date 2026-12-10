ALTER TABLE "cities" ADD CONSTRAINT "cities_name_key" UNIQUE("name");--> statement-breakpoint
ALTER TABLE "cities" ADD CONSTRAINT "cities_code_key" UNIQUE("code");