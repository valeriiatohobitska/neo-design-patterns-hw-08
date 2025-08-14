import { Renderer } from "./Renderer";
import { DocComponent } from "../interfaces/DocComponent";

export class MarkdownRenderer implements Renderer {
  render(components: DocComponent[]): string {
    return components.map(c => c.render()).join("\n");
  }
}
