import { DocComponent } from "../interfaces/DocComponent";
import { RenderContext } from "../interfaces/RenderContext";
import { RenderEventPublisher } from "../RenderEventPublisher";

export class TextBlock implements DocComponent {
  constructor(private content: string) {}

  render(): string {
    const start = Date.now();
    const output = `${this.content}\n`;
    const end = Date.now();

    RenderEventPublisher.notify({
      type: "Paragraph",
      content: this.content,
      renderTime: end - start,
    });

    return output;
  }
}
