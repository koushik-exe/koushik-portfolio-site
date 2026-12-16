-- DESIGN 17.6: aggregate page views per post per day.
-- The public post page fires a beacon that increments "count"; no visitor
-- identity is stored, so the table holds counts only.

-- CreateTable
CREATE TABLE "PostView" (
    "id" SERIAL NOT NULL,
    "postId" INTEGER NOT NULL,
    "day" DATE NOT NULL,
    "count" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "PostView_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "PostView_day_idx" ON "PostView"("day");

-- CreateIndex
CREATE UNIQUE INDEX "PostView_postId_day_key" ON "PostView"("postId", "day");

-- AddForeignKey
ALTER TABLE "PostView" ADD CONSTRAINT "PostView_postId_fkey" FOREIGN KEY ("postId") REFERENCES "Post"("id") ON DELETE CASCADE ON UPDATE CASCADE;
