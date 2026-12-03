import { Controller, Get, Param, Res, NotFoundException } from "@nestjs/common";
import { join } from "path";
import { existsSync } from "fs";

const DATA_DIR = join(process.cwd(), "data");

@Controller("media")
export class MediaController {
  @Get("exercises/{*imagePath}")
  getExerciseImage(@Param("imagePath") imagePath: string | string[], @Res() res: any) {
    const fullPath = join(DATA_DIR, Array.isArray(imagePath) ? imagePath.join("/") : imagePath);

    if (!existsSync(fullPath)) {
      throw new NotFoundException("Image not found");
    }

    res.sendFile(fullPath);
  }
}
