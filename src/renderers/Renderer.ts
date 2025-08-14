import { DocComponent } from "../interfaces/DocComponent";

export interface Renderer {
  render(components: DocComponent[]): string;
}
