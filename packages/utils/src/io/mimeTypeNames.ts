import { z } from "zod";
import { type ConstantValue, createConstant } from "../values";

export const MimeTypeName = createConstant("MimeTypeName", [
	"application/json",
	"application/octet-stream",
	"application/zip",
	"image/gif",
	"image/jpeg",
	"image/png",
	"text/css",
	"text/csv",
	"text/plain",
	"video/mp4",
	"video/msvideo",
	"video/x-ms-wmv",
]);

export type MimeTypeName = ConstantValue<typeof MimeTypeName>;

export const mimeTypeNameSchema = z.enum(MimeTypeName.values);

export const asMimeTypeName = (value: unknown): MimeTypeName =>
	mimeTypeNameSchema.parse(value);

export const isMimeTypeName = (obj: unknown): obj is MimeTypeName =>
	mimeTypeNameSchema.safeParse(obj).success;

export const ApplicationJson =
	"application/json" as const satisfies MimeTypeName;
export const ApplicationOctetStream =
	"application/octet-stream" as const satisfies MimeTypeName;
export const ApplicationZip = "application/zip" as const satisfies MimeTypeName;
export const ImageGif = "image/gif" as const satisfies MimeTypeName;
export const ImageJpeg = "image/jpeg" as const satisfies MimeTypeName;
export const ImagePng = "image/png" as const satisfies MimeTypeName;
export const TextCss = "text/css" as const satisfies MimeTypeName;
export const TextCsv = "text/csv" as const satisfies MimeTypeName;
export const TextPlain = "text/plain" as const satisfies MimeTypeName;
export const VideoMp4 = "video/mp4" as const satisfies MimeTypeName;
export const VideoMsVideo = "video/msvideo" as const satisfies MimeTypeName;
export const VideoWmv = "video/x-ms-wmv" as const satisfies MimeTypeName;
