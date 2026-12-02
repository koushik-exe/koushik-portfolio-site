-- CreateTable
CREATE TABLE "SiteStatus" (
    "id" INTEGER NOT NULL DEFAULT 1,
    "label" VARCHAR(60) NOT NULL,
    "tone" TEXT NOT NULL DEFAULT 'available',
    "visible" BOOLEAN NOT NULL DEFAULT true,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SiteStatus_pkey" PRIMARY KEY ("id")
);

-- Seed the single row with the current public line (src/lib/home.ts).
INSERT INTO "SiteStatus" ("id", "label", "tone", "visible", "updatedAt")
VALUES (1, 'Open to entry-level analyst roles', 'available', true, CURRENT_TIMESTAMP)
ON CONFLICT ("id") DO NOTHING;
