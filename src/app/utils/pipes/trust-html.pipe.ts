import { inject, Pipe, PipeTransform } from "@angular/core";
import { DomSanitizer, SafeHtml } from "@angular/platform-browser";

@Pipe({
  name: "trustHtml",
  standalone: false,
})
export class TrustHtmlPipe implements PipeTransform {
  private sanitizer = inject(DomSanitizer);

  transform(value: string): SafeHtml | string {
    if (!value || typeof value !== "string") return "";

    if (this.isCleanSvg(value)) {
      return this.sanitizer.bypassSecurityTrustHtml(value);
    }

    return value; // fallback — Angular sanitizes normally
  }

  private isCleanSvg(value: string): boolean {
    const trimmed = value.trim();

    // 1. Must start and end with <svg> tags
    if (!trimmed.startsWith("<svg") || !trimmed.includes("</svg>")) {
      return false;
    }

    // 2. Parse it as real DOM — catches malformed SVG
    const parser = new DOMParser();
    const doc = parser.parseFromString(trimmed, "image/svg+xml");

    // 3. DOMParser returns a <parsererror> if SVG is invalid
    const parseError = doc.querySelector("parsererror");
    if (parseError) return false;

    const svg = doc.querySelector("svg");
    if (!svg) return false;

    // 4. Block dangerous elements
    const dangerousTags = [
      "script",
      "iframe",
      "object",
      "embed",
      "use",
      "foreignObject",
    ];
    for (const tag of dangerousTags) {
      if (svg.querySelector(tag)) return false;
    }

    // 5. Block dangerous attributes on ALL elements
    const dangerousAttrs = [
      "onload",
      "onclick",
      "onerror",
      "onmouseover",
      "href",
      "xlink:href",
    ];
    const allElements = svg.querySelectorAll("*");
    for (const el of Array.from(allElements)) {
      for (const attr of dangerousAttrs) {
        if (el.hasAttribute(attr)) return false;
      }
    }

    return true;
  }
}
