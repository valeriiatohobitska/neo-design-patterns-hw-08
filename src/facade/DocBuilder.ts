import { DocComponent } from "../interfaces/DocComponent";
import { Renderer } from "../renderers/Renderer";

export class DocBuilder {
  private components: DocComponent[] = [];

  addComponent(component: DocComponent): void {
    this.components.push(component);
  }

  build(renderer: Renderer): string {
    return renderer.render(this.components);
  }
}
