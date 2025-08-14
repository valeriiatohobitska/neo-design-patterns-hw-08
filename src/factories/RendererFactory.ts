import { MarkdownRenderer } from "../renderers/MarkdownRenderer";
import { PlainTextRenderer } from "../renderers/PlainTextRenderer";
import { Renderer } from "../renderers/Renderer";

export class RendererFactory {
  static create(type: string): Renderer {
    switch (type) {
      case "markdown":
        return new MarkdownRenderer();
      case "plain":
        return new PlainTextRenderer();
      default:
        throw new Error("Unknown renderer type");
    }
  }
}
