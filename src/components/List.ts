import { DocComponent } from "../interfaces/DocComponent";
import { RenderContext } from "../interfaces/RenderContext";
import { RenderEventPublisher } from "../RenderEventPublisher";

export class List implements DocComponent {
  constructor(private items: string[], private ordered: boolean) {}

  render(): string {
    const start = Date.now();
    const output =
      this.items
        .map((item, index) => {
          const prefix = this.ordered ? `${index + 1}.` : "-";
          return `${prefix} ${item}`;
        })
        .join("\n") + "\n";
    const end = Date.now();

    RenderEventPublisher.notify({
      type: "List",
      content: output,
      items: this.items,
      renderTime: end - start,
    });

    return output;
  }
}
