import { Controller, Post, Body } from '@nestjs/common';
import { S3Service } from './s3.service';

@Controller('uploads')
export class S3Controller {
  constructor(private readonly s3Service: S3Service) {}

  @Post('signed-url')
  async getSignedUrl(
    @Body('fileName') fileName: string,
    @Body('fileType') fileType: string,
  ) {
    return this.s3Service.generateUploadUrl(fileName, fileType);
  }
}
