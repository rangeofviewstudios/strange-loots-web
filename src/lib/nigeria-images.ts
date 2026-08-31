/**
 * Photography from the Nigeria trip.
 *
 * Sources live in `assets/originals/nigeria/` (git-ignored). The served files
 * here are resized to a 2400px long edge and re-encoded with mozjpeg q82;
 * Next/Image handles per-device sizing and AVIF/WebP from there.
 */

export type NigeriaImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  blurDataURL: string;
};

export const NIGERIA_IMAGES = {
  "nigeria-portrait-stairs": {
    src: "/images/nigeria/nigeria-portrait-stairs.jpg",
    width: 1800,
    height: 2400,
    alt: "Mr. Strangeloots in navy agbada beneath a staircase in Lagos, Nigeria",
    blurDataURL:
      "data:image/jpeg;base64,/9j/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAVABADASIAAhEBAxEB/8QAFwAAAwEAAAAAAAAAAAAAAAAAAAMEBf/EACUQAAIBAwMCBwAAAAAAAAAAAAECAwAEERIhQQUxEyJRYXHB0f/EABUBAQEAAAAAAAAAAAAAAAAAAAED/8QAFxEAAwEAAAAAAAAAAAAAAAAAAAERMf/aAAwDAQACEQMRAD8A0Lq9lbUqkoqgZ0nc54zxU69Ru7ceFIBK+AdTbYzxt3pL3GqO4nVAgjXUAxzlvf4qeOSSea3EhBZ9Ckjnt9VN2UopYOntSxVo5GjJ2bA2YehpUDKj28TxhllIwy+VkJ5B/aKKFgvT/9k=",
  },
  "nigeria-portrait-church": {
    src: "/images/nigeria/nigeria-portrait-church.jpg",
    width: 1597,
    height: 2400,
    alt: "Mr. Strangeloots outside a Lagos church, the Nicene Creed carved into the wall behind him",
    blurDataURL:
      "data:image/jpeg;base64,/9j/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAYABADASIAAhEBAxEB/8QAGAAAAgMAAAAAAAAAAAAAAAAAAAQCAwX/xAAfEAACAQQDAQEAAAAAAAAAAAABAgMABAURITFBEyL/xAAWAQEBAQAAAAAAAAAAAAAAAAADAQL/xAAYEQADAQEAAAAAAAAAAAAAAAAAAREhEv/aAAwDAQACEQMRAD8AevJxDC0hIGhxv0+VlxZaZ7uOBSvxYBXXXexzV2dBax2Cfy4NQwdrBJZG4eMNMCzBj2NVqZSXYM5CJ7i2dEXk6157Rj4ZrWGWPjRdtAjwnuiii6YkR//Z",
  },
  "nigeria-arrival-car": {
    src: "/images/nigeria/nigeria-arrival-car.jpg",
    width: 2400,
    height: 1597,
    alt: "Mr. Strangeloots in a beaded crown, arriving through the rain in Lagos",
    blurDataURL:
      "data:image/jpeg;base64,/9j/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAALABADASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAABAL/xAAiEAACAgEDBAMAAAAAAAAAAAABAgMEIQAREwUSUYExYcH/xAAVAQEBAAAAAAAAAAAAAAAAAAABAv/EABcRAQADAAAAAAAAAAAAAAAAAAABMUH/2gAMAwEAAhEDEQA/AEdTuXZmhjq8kLHdmPcPWTg51NC7dKPF1BHDLgSoNt/fx+HQas0iWKkQbeKZzyIchs+Do9aR5nNeR2aLmYdu/wB+dXomn//Z",
  },
  "nigeria-regal-full": {
    src: "/images/nigeria/nigeria-regal-full.jpg",
    width: 1920,
    height: 2400,
    alt: "Mr. Strangeloots in full Yoruba ceremonial dress under a floral arch",
    blurDataURL:
      "data:image/jpeg;base64,/9j/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAUABADASIAAhEBAxEB/8QAGAAAAgMAAAAAAAAAAAAAAAAAAAMBBAX/xAAhEAABAwQCAwEAAAAAAAAAAAABAgMRAAQSIRMxIjJRof/EABYBAQEBAAAAAAAAAAAAAAAAAAIEBf/EABgRAAMBAQAAAAAAAAAAAAAAAAAREgFB/9oADAMBAAIRAxEAPwBzt06O2TyK8QQRBUeqYi5JCVZImcFAH0I7ms9u4S460XCW2M8gsjQIGv2llSGXrksnkZzMEGdmJI+0axMUl9TKHEYqGoiKjhbSCAgAHURRRWc9kq6f/9k=",
  },
  "nigeria-regal-portrait": {
    src: "/images/nigeria/nigeria-regal-portrait.jpg",
    width: 1920,
    height: 2400,
    alt: "Portrait of Mr. Strangeloots in striped agbada, coral beads and a Yoruba crown",
    blurDataURL:
      "data:image/jpeg;base64,/9j/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAUABADASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAUE/8QAJBAAAgEDAwMFAAAAAAAAAAAAAQIRAAMEBRIhFEFxIjEyUZH/xAAWAQEBAQAAAAAAAAAAAAAAAAABAAL/xAAZEQEAAgMAAAAAAAAAAAAAAAAAETIBAkH/2gAMAwEAAhEDEQA/AGXqAt4zrjZKG5bIifeO4rUmVadghc7hHaN7RyB4rJgsr5LvcVdqowJaPkT9VK06/c60vdn0ttA/aOS3CvouPbOQ8gkpsIM8zyan5ICarlqvAEsPM0pRrRZs/9k=",
  },
  "nigeria-celebration": {
    src: "/images/nigeria/nigeria-celebration.jpg",
    width: 2400,
    height: 1597,
    alt: "Family and friends dancing in matching ankara at a Lagos celebration",
    blurDataURL:
      "data:image/jpeg;base64,/9j/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAALABADASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAABQAD/8QAIhAAAQIFBAMAAAAAAAAAAAAAAQIDABESIUEEEyIxBbHB/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAH/xAAYEQEBAAMAAAAAAAAAAAAAAAABACFBUf/aAAwDAQACEQMRAD8AJT5DcCSpyrjTeXY+YjRvWuNsoU0RQFcQQLA49wTOTTgwDIROrVtKE7V9RBezDq//2Q==",
  },
} as const satisfies Record<string, NigeriaImage>;

export type NigeriaImageKey = keyof typeof NIGERIA_IMAGES;
