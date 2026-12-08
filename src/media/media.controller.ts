import { Controller, Get, Param, Res, NotFoundException, BadRequestException } from "@nestjs/common";
import { Throttle } from "@nestjs/throttler";
import { resolve, sep, extname } from "path";
import { existsSync, statSync } from "fs";

const DATA_DIR = resolve(process.cwd(), "data");
const ALLOWED_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".gif", ".webp", ".svg", ".bmp"]);

const ONE_YEAR_IN_SECONDS = 365 * 24 * 60 * 60;

@Controller("media")
export class MediaController {
  @Throttle({ default: { limit: 60, ttl: 60000 } })
  @Get("exercises/{*imagePath}")
  getExerciseImage(@Param("imagePath") imagePath: string | string[], @Res() res: any) {
    const relativePath = Array.isArray(imagePath) ? imagePath.join("/") : imagePath;

    if (!relativePath || relativePath.includes("\0")) {
      throw new BadRequestException("Invalid image path");
    }

    const fullPath = resolve(DATA_DIR, relativePath);

    if (!fullPath.startsWith(DATA_DIR + sep) && fullPath !== DATA_DIR) {
      throw new NotFoundException("Image not found");
    }

    if (!existsSync(fullPath)) {
      throw new NotFoundException("Image not found");
    }

    const stat = statSync(fullPath);
    if (!stat.isFile()) {
      throw new NotFoundException("Image not found");
    }

    const ext = extname(relativePath).toLowerCase();
    if (!ALLOWED_EXTENSIONS.has(ext)) {
      throw new BadRequestException("Unsupported file type");
    }

    res.setHeader("Cache-Control", `public, max-age=${ONE_YEAR_IN_SECONDS}, immutable`);
    res.sendFile(fullPath);
  }
}
