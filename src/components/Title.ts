import { DocComponent } from "../interfaces/DocComponent";
import { RenderContext } from "../interfaces/RenderContext";
import { RenderEventPublisher } from "../RenderEventPublisher";

export class Title implements DocComponent {
  constructor(private content: string, private level: number = 1) {}

  render(): string {
    const start = Date.now();
    const output = `${"#".repeat(this.level)} ${this.content}\n`;
    const end = Date.now();

    RenderEventPublisher.notify({
      type: "Section",
      content: this.content,
      level: this.level,
      renderTime: end - start,
    });

    return output;
  }
}
