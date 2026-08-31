/**
 * Lookbook photography for the clothing section.
 *
 * Sources live in `assets/originals/merch/` (git-ignored). Served files are
 * resized to a 2400px long edge and re-encoded with mozjpeg q82; Next/Image
 * handles per-device sizing and AVIF/WebP from there. All three are 3:4.
 */

export type MerchImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  blurDataURL: string;
};

export const MERCH_IMAGES = {
  "merch-red-sofa": {
    src: "/images/merch/merch-red-sofa.jpg",
    width: 1800,
    height: 2400,
    alt: "Strange Loots streetwear — lookbook shot on a red sofa",
    blurDataURL:
      "data:image/jpeg;base64,/9j/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAVABADASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAgMA/8QAJBAAAgIBAgYDAQAAAAAAAAAAAQIDEQAEEhMhMkFhoRQxUnH/xAAXAQADAQAAAAAAAAAAAAAAAAABAgME/8QAGxEAAgIDAQAAAAAAAAAAAAAAAQIAEQMSIUH/2gAMAwEAAhEDEQA/ABMjCLmCWrpA85CKSMtwzu3ba2+8csTaiWOMjhKT1Ob59veT1EfxwBCwdnWw3Yjnf8N5Le+TQ+Ap7CmjBXiSSuzimBuqOWhnZnZaAQksF/JP3Xg5s2GhEZixsz//2Q==",
  },
  "merch-black-sofa": {
    src: "/images/merch/merch-black-sofa.jpg",
    width: 1799,
    height: 2400,
    alt: "Strange Loots streetwear — lookbook shot on a black sofa",
    blurDataURL:
      "data:image/jpeg;base64,/9j/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAVABADASIAAhEBAxEB/8QAFwABAQEBAAAAAAAAAAAAAAAABQABBP/EACEQAAIBBAICAwAAAAAAAAAAAAECBAADERIhQRMxFCJh/8QAFAEBAAAAAAAAAAAAAAAAAAAAAv/EABcRAAMBAAAAAAAAAAAAAAAAAAABEQL/2gAMAwEAAhEDEQA/AFZkePfiXzIL+EgbBB9jz1XKk6JCtKYUDIt2gd3IBVcnjs9VvyiyGE8c3GdBsm2px+EUbaEG81xJqSYxQ6IFbI1HoHPs5zzQQxqO4lRjdZFVgxXI7xQ8uMIci3ZDl0Yej1VVQTmoNq5p/9k=",
  },
  "merch-apartment": {
    src: "/images/merch/merch-apartment.jpg",
    width: 1800,
    height: 2400,
    alt: "Strange Loots streetwear — lookbook shot in an Atlanta apartment",
    blurDataURL:
      "data:image/jpeg;base64,/9j/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAVABADASIAAhEBAxEB/8QAGAAAAgMAAAAAAAAAAAAAAAAAAAQCAwX/xAAiEAACAQMEAgMAAAAAAAAAAAABAgMABBEFEhMhQVGBkfD/xAAVAQEBAAAAAAAAAAAAAAAAAAABAv/EABcRAQADAAAAAAAAAAAAAAAAAAABESH/2gAMAwEAAhEDEQA/AGLicRTMpYFljLcee8e6Xkd3jWRSFDdqVOTVd83EsyXNovMUKLMhIOPxpixst2m2rx5O4jep8YPeKioVrR1K2S4jRW6JkUZ+alp8XHC6A5CyuB95oooL/9k=",
  },
} as const satisfies Record<string, MerchImage>;
